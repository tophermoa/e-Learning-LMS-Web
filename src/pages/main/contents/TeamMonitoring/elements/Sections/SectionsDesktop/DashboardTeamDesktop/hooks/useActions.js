import { useState, useEffect } from 'react'
import { getOverview } from '../../../../../../../../../api/repositories'
import { useDispatch, useSelector } from 'react-redux'
import { setInvalidToken } from '../../../../../../../../../redux/features/main/invalidTokenSlice'
import { listProgram } from "../constant";

const useActions = (setStateLoadingOverview, setStateDataOverview) => {
    const dispatch = useDispatch()
    const [ loadingOverview, setLoadingOverview ] = useState(false)
    const [ programs, setPrograms ] = useState([])
    const [ dataOverview, setDataOverview ] = useState()

    const fetchOverview = async() => {
        setLoadingOverview(true);
        setStateLoadingOverview(true) // setStateLoadingOverview is from Anchor Page Team Monitoring


        try {
            const { data, status } = await getOverview();
            dispatch(setInvalidToken(status))
            // const { data, status } = listProgram;
            if(status === 200){
                setDataOverview(data)
                filterOngoingProgram(data.programs)
                setStateDataOverview(data) // setStateDataOverview is from Anchor Page Team Monitoring
            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch Overview "+err)
            setDataOverview(null)
            setPrograms([])
            setStateDataOverview(null)
        } finally {
            setLoadingOverview(false)
            setStateLoadingOverview(false)
        }
    };

    const filterOngoingProgram = (data) => {
        const filt = data.filter((itemProgram) => 
            (itemProgram.total_user > 0 && itemProgram.total_completed_user !== itemProgram.total_user)
        )

        const sortProgram = filt.sort((firstitem, seconditem) => firstitem.total_completed_user - seconditem.total_completed_user)

        setPrograms(sortProgram)
    }

    useEffect(() => {
        fetchOverview()
    },[])

    return{
        loadingOverview,
        programs,
        dataOverview
    }
}

export default useActions