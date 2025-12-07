import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { getRewardsHistory } from '../../../../../../../api/repositories'
import { useDispatch, useSelector } from 'react-redux'
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'
import { dataRewardsHistory } from '../constant'

const useActions = () => {
    const dispatch = useDispatch()
    const [ loadingTableHistory, setLoadingTableHistory ] = useState(true)
    const [ listHistoryReward, setListHistoryReward ] = useState([])

    const fetchListRewardsHistory = async() => {
        setLoadingTableHistory(true)

        try {
            const { data, status } = await getRewardsHistory()
            dispatch(setInvalidToken(status))
            // const { data } = dataRewardsHistory;

            setListHistoryReward([...data])
        } catch (error) {
            console.log(error.message)
            setListHistoryReward([])
        } finally {
            setLoadingTableHistory(false);
        }
    }

    useEffect(() => {
        fetchListRewardsHistory()
    },[])

    return{
        loadingTableHistory,
        listHistoryReward
    }
}

export default useActions