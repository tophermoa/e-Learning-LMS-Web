import { useState, useEffect } from 'react'
import { selectedPrograms, getOverview } from '../../../../../../../../api/repositories'
import { useDispatch, useSelector } from 'react-redux'
import { setInvalidToken } from '../../../../../../../../redux/features/main/invalidTokenSlice'
import moment from 'moment'
import { listSelectedProgam } from '../constant'
import { setTitleDetailTeamMonitoringOnBoarding, setLoadingTitleDetailTeamMonitoringOnBoarding } from "../../../../../../../../redux/features/main/localizationSlice";


const useActions = (location, filter, setSelectedRowKeys, setSelectedRowData) => {
    const dispatch = useDispatch()
    const [ loadingSelectedProgram, setLoadingTeamSelectedProgram ] = useState(true)
    const [ dataSelectedProgram, setDataSelectedProgram ] = useState([])
    const [ dataOverviewSelected, setDataOverviewSelected ] = useState()
    
    const arrId = location.pathname.split('/');
    const programId = arrId[arrId.length - 1]

    const titleDetailTeamMonitoringOnBoarding = useSelector(
        (state) => state.localization.titleDetailTeamMonitoringOnBoarding
    );

    const fetchProgramSelected = async(filter) => {
        setLoadingTeamSelectedProgram(true);

        let param;
        switch (filter) {
            case ("allprogress"):
                param = "?journey_id="+parseInt(programId)
                break;
            case ("ongoing"):
                param = "?journey_id="+parseInt(programId)+"&status="+filter
            break;
            case ("completed"):
                param = "?journey_id="+parseInt(programId)+"&status="+filter
            break;
            default:
                param = "?journey_id="+parseInt(programId)
            }

        titleDetailTeamMonitoringOnBoarding ? dispatch(setLoadingTitleDetailTeamMonitoringOnBoarding(false)) : dispatch(setLoadingTitleDetailTeamMonitoringOnBoarding(true));

        try {
            const { data, status } = await selectedPrograms(param);
            dispatch(setInvalidToken(status))
            // const { data, status } = listSelectedProgam;
            if(status === 200){
                filterExpireProgram(data)
            } else {
                console.log("Fetch Selected Program status not return 200")
            }

            //untuk set title di mobile version
            const getNameJourney = data.map((item) => {
                const idJourney = parseInt(arrId[arrId.length - 1]);
                return item.journeys
                    .filter(journey => journey.id === idJourney)
                    .map(journey => journey.name);
            })
            dispatch(setTitleDetailTeamMonitoringOnBoarding(getNameJourney[0][0] || "Team Monitoring"));
        } catch (err) {
            console.log("Error fetch Selected Program "+err)
            setDataSelectedProgram([])
            dispatch(setTitleDetailTeamMonitoringOnBoarding(""));
        } finally {
            setLoadingTeamSelectedProgram(false)
            dispatch(setLoadingTitleDetailTeamMonitoringOnBoarding(false));
        }
    };

    const fetchOverviewSelectedProgam = async() => {
        try {
            const { data, status } = await getOverview();
            dispatch(setInvalidToken(status))
            if(status === 200){
                findProgram(data)
            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch Overview Selected Program "+err)
        } finally {
            
        }
    };

    const findProgram = (data) => {
        const selectedProgamData = data.programs.filter((item) =>
            (item.program_id === parseInt(programId))
        )

        setDataOverviewSelected(selectedProgamData[0])
    }

    const filterExpireProgram = (data) => {

        // initiate moment js Now, today, and 30 days future
        let today = new Date()
        
        
        // count date start from today
        // isBetween((yesterday + 1), (30 - 1)) or 0 to 29
        let Now = moment().subtract(1, 'day').format('YYYY-MM-DD')
        let futureDate = new Date(new Date().setDate(today.getDate() + 30));

        // validate Range 30 days from now
        const validateRange = [].concat(...data.map((dataItem) => {
            if(dataItem.last_access !== "" && dataItem.last_access !== null && dataItem.last_access !== undefined){
                dataItem.last_access = moment(dataItem.last_access).format("DD MMM YYYY")
            } else {
                dataItem.last_access = "-"
            }

            if(dataItem.end_date !== "" && dataItem.end_date !== "Expired" && dataItem.end_date !== undefined && dataItem.end_date !== null){
                let itemEndDate = moment(dataItem.end_date).format('YYYY-MM-DD')
                let momentFutureDate = moment(futureDate).format('YYYY-MM-DD')
    
                let compareDate = moment(itemEndDate, "YYYY-MM-DD");
                let startDate   = moment(Now, "YYYY-MM-DD");
                let endDate     = moment(momentFutureDate, "YYYY-MM-DD");
    
                // console.log(startDate)
                // console.log(endDate)
                // comparing date from 30 days from now
                if(compareDate.isBetween(startDate, endDate) !== false){
                    // if end_date inside range between 30 days from now
                    let thisDay = moment(Now, "YYYY-MM-DD");
                    let endDateDay = moment(itemEndDate, "YYYY-MM-DD");
                    let duration = moment.duration(thisDay.diff(endDateDay));

                    dataItem.days_left = 0 - duration.asDays()
                    return dataItem
                } else {
                    // if end_date not inside range between 30 days from now
                    let isNow = moment().format('YYYY-MM-DD')

                    if(moment(isNow).isAfter(itemEndDate) == true){
                        dataItem.days_left = "Overdue" // assumtion as Zero -1 mean Overdue
                    } else {
                        dataItem.days_left = "-"
                    }
                    return dataItem
                }
            } else {
                // if end_date empty or "" or undefined or "Expired"
                dataItem.days_left = "-"
                return dataItem
            }
        }))

        const sortInit = validateRange.sort((firstItem, secondItem) => firstItem.progress - secondItem.progress)
        const notCompleteArr = sortInit.filter((item) => (item.progress < 100))
        const completeArr = sortInit.filter((item) => (item.progress >= 100))

        const completeArrSort = completeArr.sort((first, sec) => ('' + first.fullname).localeCompare(sec.fullname))

        const allArrCombine = notCompleteArr.concat(completeArrSort)

        // console.log(validateRange)
        setDataSelectedProgram([...allArrCombine]);
    }

    useEffect(() => {
        fetchOverviewSelectedProgam()
    },[])

    useEffect(() => {
        fetchProgramSelected(filter)
        setSelectedRowKeys([])
        setSelectedRowData([])
    },[filter])
    
    return{
        loadingSelectedProgram,
        dataSelectedProgram,
        dataOverviewSelected
    }
}

export default useActions