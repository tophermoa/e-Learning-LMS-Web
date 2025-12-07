import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { selectedPrograms } from '../../../../../../../../api/repositories'
import { useDispatch, useSelector } from 'react-redux'
import { setInvalidToken } from '../../../../../../../../redux/features/main/invalidTokenSlice'
import { listTeamLearningStatus } from '../constant'

// func to determine first init
const firstInit = () => {
    const isMountRef = useRef(true);
    useEffect(() => {
      isMountRef.current = false;
    }, []);
    return isMountRef.current;
};

const useActions = (location, filter, valueSearch) => {
    const dispatch = useDispatch()
    const [ loadingLearningStatusDetail, setLoadingLearningStatusDetail ] = useState(true)
    const [ loadingFetching, setLoadingFetching] = useState(true) // state loading only for fetch
    const [ dataLearningStatusDetail, setLearningStatusDetailData ] = useState([]) // manipulation data
    const [ dataAccomodate, setDataAccomodate ] = useState([]) // real data from API
    
    const isFirstInit = firstInit();

    const fetchLearningStatusDetail = async(filter) => {
        setLoadingLearningStatusDetail(true);
        setLoadingFetching(true);

        let param;
        switch (filter) {
            case ("allprogress"):
                param = ""
                break;
            case ("ongoing"):
                param = "?status="+filter
            break;
            case ("completed"):
                param = "?status="+filter
            break;
            default:
                param = ""
            } 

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
            setLoadingLearningStatusDetail(false)
            setLoadingFetching(false);
        }
    };

    const sortingDataTeam = (data) => {
        const sorting = data.sort((firstItem, secondItem) => {
            if(location.pathname === '/team-monitoring/team-profile'){
                return ('' + firstItem.fullname).localeCompare(secondItem.fullname)
            } else {
                return secondItem.total_ongoing - firstItem.total_ongoing
            }
        })

        // get input search-table value
        const valInput = document.getElementsByClassName('search-table')[0].querySelector('input').value
        console.log(valInput)
        if(valInput.length >= 3 || valInput.length === 0) {
            filterSearching(valInput, sorting)
        } else {
            setLearningStatusDetailData(sorting)
        }
        setDataAccomodate(sorting)
    }

    const filterSearching = (value, data) => {

        const trimResult = data.filter((e) => (e.fullname.toLowerCase().indexOf(value.toLowerCase()) > -1))
        if(value.length >= 3 || value.length === 0) setLearningStatusDetailData(trimResult)

        // console.log(trimResult)
        
        setLoadingLearningStatusDetail(false);
    }
    
    
    useEffect(() => {
        fetchLearningStatusDetail(filter);
    },[filter])

    useEffect(() => {
            if(isFirstInit && valueSearch.length < 3){

            } else {
                if(loadingFetching === false){
                    if(valueSearch.length >= 3 || valueSearch.length === 0) setLoadingLearningStatusDetail(true)
                    const delayDebounceFn = setTimeout(() => {
                        filterSearching(valueSearch, dataAccomodate);
                    }, 800)
                    
                    return () => clearTimeout(delayDebounceFn)
                }
            }
    },[valueSearch])

    return{
        loadingLearningStatusDetail,
        dataLearningStatusDetail
    }
}

export default useActions