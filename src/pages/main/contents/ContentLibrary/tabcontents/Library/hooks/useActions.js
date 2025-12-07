import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { getContentLibrary } from '../../../../../../../api/repositories';
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'

const useActions = (flagChangeTab) => {
    const dispatch = useDispatch()
    const [ loadingContentLibrary, setLoadingContentLibrary ] = useState(false)
    const [ contentLibData, setContentLibData ] = useState([]);

    const fetchContentLibrary = async() => {
        setLoadingContentLibrary(true);


        try {
            const { data, status } = await getContentLibrary();
            dispatch(setInvalidToken(status))
            if(status === 200){
                setContentLibData(data)
            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch Content Library "+err)
            setLoadingContentLibrary(false)
            setContentLibData([])
        } finally {
            setLoadingContentLibrary(false)
        }
    };

    useEffect(() => {
        if(flagChangeTab === "contentlibrary") fetchContentLibrary()
    },[flagChangeTab]) // trigger fetch when tab changed
    
    return {
        loadingContentLibrary,
        contentLibData
    };
}

export default useActions;