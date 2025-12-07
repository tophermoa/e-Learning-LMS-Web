import { useState, useEffect } from 'react';
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { getListCourse, getListModule, getListModuleSupport } from '../../../../../../api/repositories';
import { setInvalidToken } from '../../../../../../redux/features/main/invalidTokenSlice'

const useActions = (mainState, loading, listJourney, courseId, checkModalQuit, activeKeys, prevKeys, refreshListModule, setRefreshListModule, setLoadingLM, setListModule, setListModuleSupport, setHiddenClick, reFetchLeftSection, setRefetchLeftSection) => {
    const dispatch = useDispatch()
    const [journey, setJourney] = useState([]);
    const [ journeyId, setJourneyId ] = useState(0);
    const [ journeyDaysLeft, setJourneyDaysLeft ] = useState(null)
    const [lengthCourse, setLengthCourse] = useState();
    const [loadingLP, setLoadingLP] = useState(true);
    const [percentCompleteCourse, setPercentCompleteCourse] = useState();
    const [ collapsedItems, setCollapsedItems ] = useState([])

    const fetchDetailJourney = async() => {
        setLoadingLP(true);

        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])

        const modulePosition = arrId.indexOf('module')
        if(modulePosition > -1) setHiddenClick(parseInt(arrId[modulePosition + 1]))

        const supportPosition = arrId.indexOf('supporting')
        if(supportPosition > -1) setHiddenClick(parseInt(arrId[supportPosition + 1]))

        setJourneyId(currentId)

        try {
            const { data, status } = await getListCourse(currentId);
            dispatch(setInvalidToken(status))
            setJourney(data);
            setLengthCourse(data.courses.length);
            countPercentageCourses(data.courses);
            setCollapsedItems([...data.courses])
        } catch (err) {
            setJourney([]);
            setCollapsedItems([])
            setJourneyId(0)
            setLoadingLP(false);
        } finally {
            getDaysLeft(listJourney, currentId)
            setLoadingLP(false);
        }
    };

    const countPercentageCourses = (data) => {
        // initiate count
        let total_module_ess = 0;
        let total_module_completed_all = 0;

        data.map((v) => {
            total_module_ess += v.total_module;
            total_module_completed_all += v.total_completed
        });

        const percent = data.length > 0 ? Math.round((total_module_completed_all/total_module_ess) * 100) : 0;
        setPercentCompleteCourse(percent);
    }

    const getDaysLeft = (item, currentId) => {
        const findJourney = item.find((journey) => journey.id === currentId)

        // initiate moment js Now, today, and 30 days future
        let today = new Date()
        // count date start from today
        // isBetween((yesterday + 1), (30 - 1)) or 0 to 29
        let Now = moment().subtract(1, 'day').format('YYYY-MM-DD')
        let futureDate = new Date(new Date().setDate(today.getDate() + 30));

        if(findJourney.end_date_format_date !== "" && findJourney.end_date_format_date !== "Expired" && findJourney.end_date_format_date !== undefined){
            let itemEndDate = moment(findJourney.end_date_format_date).format('YYYY-MM-DD')
            let momentFutureDate = moment(futureDate).format('YYYY-MM-DD')

            let compareDate = moment(itemEndDate, "YYYY-MM-DD");
            let startDate   = moment(Now, "YYYY-MM-DD");
            let endDate     = moment(momentFutureDate, "YYYY-MM-DD");

            // comparing date from 30 days from now
            if(compareDate.isBetween(startDate, endDate) !== false){
                let thisDay = moment(Now, "YYYY-MM-DD");
                let endDateDay = moment(itemEndDate, "YYYY-MM-DD");
                let duration = moment.duration(thisDay.diff(endDateDay));

                setJourneyDaysLeft(0 - duration.asDays())
            } else {
                let isNow = moment().format('YYYY-MM-DD')

                if(moment(isNow).isAfter(itemEndDate) == true){
                    setJourneyDaysLeft(-1) // assumtion as Zero -1 mean Overdue
                }
            }
        }
    }

    const fetchDetailCourse = async() => {
        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])

        setLoadingLM(true)

        try {
            const { data, status } = await getListModule(currentId, courseId);
            dispatch(setInvalidToken(status))
            setListModule(data)
            mainState.setLastModule(data)
        } catch (err) {
            setListModule(null)
            setLoadingLM(false)
        } finally {
            fetchSupportingModule(currentId, courseId)
        }
    };

    const fetchSupportingModule = async(JId, CId) => {
        // console.log(JId, courseId)
        try {
            const { data, status } = await getListModuleSupport(JId, CId);
            dispatch(setInvalidToken(status))
            setListModuleSupport(data)
            mainState.setLastModuleSupport(data)
        } catch (err) {
            setListModuleSupport(null)
            setLoadingLM(false)
        } finally {
            setLoadingLM(false)
            setRefreshListModule(false)

            // only to get percentage Course completed and Modules Completed
            reFetchDetailJourney()
        }
    }

    
    // only to get percentage Course completed and Modules Completed
    const reFetchDetailJourney = async() => {

        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])

        try {
            const { data, status } = await getListCourse(currentId);
            dispatch(setInvalidToken(status))
            countPercentageCourses(data.courses);
            countEssentialCompleted(data.courses);
        } catch (err) {
            
        } finally {
            if(reFetchLeftSection === true) setRefetchLeftSection(false)
        }
    };

    const countEssentialCompleted = (data) => {
        document.querySelectorAll('.amount-module-completed').forEach((e, idx) => {
            e.innerHTML = data[idx].total_completed;
        })
    }

    useEffect(() => {
        if(loading === false) fetchDetailJourney();
    }, [loading]);

    useEffect(() => {
        // fetch List Module and List Module Support if popupModalQuit Stream Scorm active and use on Page Stream Scorm
        // this fetch List Module and List Module Support used for if page reload on Page Stream Scorm
        if(checkModalQuit === true && activeKeys.length > 0 && parseInt(prevKeys[0]) !== parseInt(activeKeys[0]) && refreshListModule === true) fetchDetailCourse()
    },[checkModalQuit, activeKeys, refreshListModule])
    

    // refetch Left Section on Learning Pages
    useEffect(() => {
        if(reFetchLeftSection === true) fetchDetailCourse()
    },[reFetchLeftSection])

    return {
        journey,
        journeyId,
        lengthCourse,
        percentCompleteCourse,
        collapsedItems,
        loadingLP,
        journeyDaysLeft,
        setPercentCompleteCourse
    };
};

export default useActions;