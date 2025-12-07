import { useState, useEffect } from 'react'
import { getTeamStatus, selectedPrograms } from '../../../../../../../../../api/repositories'
import { useDispatch, useSelector } from 'react-redux'
import { setInvalidToken } from '../../../../../../../../../redux/features/main/invalidTokenSlice'
import { listLearning } from '../constant'

const useActions = (setIsEmptyStatus, stateLoad) => {
    const dispatch = useDispatch()
    const [ loadingTeamLearningStatus, setLoadingTeamLearningStatus ] = useState(false)
    const [ dataLearningStatus, setDataLearningStatus ] = useState([])
    const [ totalData, setTotalData ] = useState(0)
    const [ indexScrollLS, setIndexScrollLS ] = useState(0)

    
    const [ loadingLearningStatusDetail, setLoadingLearningStatusDetail ] = useState(true)
    const [ loadingFetching, setLoadingFetching] = useState(true) // state loading only for fetch
    const [ dataLearningStatusDetail, setLearningStatusDetailData ] = useState([]) // manipulation data
    const [ dataAccomodate, setDataAccomodate ] = useState([]) // real data from API

    const fetchTeamLearningStatus = async() => {
        if(dataLearningStatus.length <= 0) setLoadingTeamLearningStatus(true);
        if(dataLearningStatus.length <= 0) stateLoad.setStateLoadingLearningStatus(true)


        try {
            // const { data, status } = listLearning;
            // const { data, status } = await getTeamStatus(indexScrollLS);
            const { data, status } = await getTeamStatus();
            dispatch(setInvalidToken(status))
            if(status === 200){
                // pagination by FE
                trimData(data.teams)
                setTotalData(data.total_ongoing)
                setIsEmptyStatus(data.teams.length > 0 ? false : true);
            }
        } catch (err) {
            console.log("Error fetch Team Learning "+err)
            setDataLearningStatus([])
        } finally {
            if(dataLearningStatus.length <= 0) setLoadingTeamLearningStatus(false)
            if(dataLearningStatus.length <= 0) stateLoad.setStateLoadingLearningStatus(false)
        }
    };

    const trimData = (data) => {
        // pagination by FE
        const copyCat = [...data]
        const dataSort = copyCat.sort((first, second) => second.total_ongoing - first.total_ongoing)
        const sizePage = 12;
        const trimming = dataSort.splice(indexScrollLS, sizePage)
        
        // append Data
        setDataLearningStatus([...dataLearningStatus, ...trimming])
    }

    const fetchLearningStatusDetail = async() => {
        setLoadingLearningStatusDetail(true);
        setLoadingFetching(true);

        let param = ""

        try {
            const { data, status } = await selectedPrograms(param);
            dispatch(setInvalidToken(status))
            // const { data, status } = listTeamLearningStatus;
            
            if(status === 200){
                sortingDataTeam(data)
            } else {
                console.log("Fetch Team Learning Status Detail status not return 200")
            }
        } catch (err) {
            console.log("Error fetch Team Learning Status Detail "+err)
            setLearningStatusDetailData([])
            setDataAccomodate([])
        } finally {
            
        }
    };

    const sortingDataTeam = (data) => {
        const sorting = data.sort((firstItem, secondItem) => {
            return ('' + firstItem.fullname).localeCompare(secondItem.fullname)
        })

        setLearningStatusDetailData(sorting)
        setDataAccomodate(sorting)
        
        setLoadingLearningStatusDetail(false)
        setLoadingFetching(false);
    }

    useEffect(() => {
        fetchTeamLearningStatus()
    },[indexScrollLS])
    
    return{
        loadingTeamLearningStatus,
        dataLearningStatus,
        totalData,
        indexScrollLS,
        setIndexScrollLS,
        loadingLearningStatusDetail,
        dataLearningStatusDetail,
        fetchLearningStatusDetail
    }
}

export default useActions