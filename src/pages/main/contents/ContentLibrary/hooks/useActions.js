import { useState, useEffect } from 'react'
import { getNotification } from '../../../../../api/repositories'

import { useDispatch } from 'react-redux'
import { setDataNewCL } from '../../../../../redux/features/notification/notificationSlice'
import { setInvalidToken } from '../../../../../redux/features/main/invalidTokenSlice'

const useActions = () => {
    const dispatch = useDispatch()

    const [ loadingContentLibrary, setLoadingContentLibrary ] = useState(true)

    const getNotif = async () => {
        setLoadingContentLibrary(true)
        try {
            const { status, data } = await getNotification('content_library')
            dispatch(setInvalidToken(status))
            if(status === 200){
                dispatch(setDataNewCL([...data]));
            }
        } catch (error) {
            console.log("Error get notif Content Library "+error.message)
            dispatch(setDataNewCL([]));
        } finally {
            setLoadingContentLibrary(false)
        }
    }

    useEffect(() => {
        getNotif()
    },[])

    return{
        loadingContentLibrary,
        setLoadingContentLibrary
    }
}

export default useActions