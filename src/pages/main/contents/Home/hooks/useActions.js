import { useState, useEffect } from 'react'
import { getNotification } from '../../../../../api/repositories'

import { useDispatch } from 'react-redux'
import { setDataNewProgram } from '../../../../../redux/features/notification/notificationSlice'
import { setInvalidToken } from '../../../../../redux/features/main/invalidTokenSlice'

const useActions = () => {
    const dispatch = useDispatch()

    const [ loadingHome, setLoadingHome ] = useState(true)

    const getNotif = async () => {
        setLoadingHome(true)
        try {
            const { status, data } = await getNotification('my_learning_journey')
            dispatch(setInvalidToken(status))
            if(status === 200){
                dispatch(setDataNewProgram([...data]));
            }
        } catch (error) {
            console.log("Error get notif "+error.message)
            dispatch(setDataNewProgram([]));
        } finally {
            setLoadingHome(false)
        }
    }

    useEffect(() => {
        getNotif()
    },[])

    return{
        loadingHome,
        setLoadingHome
    }
}

export default useActions