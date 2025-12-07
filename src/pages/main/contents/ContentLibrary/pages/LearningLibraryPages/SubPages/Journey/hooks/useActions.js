import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { setJourneyIsCollection } from '../../../../../../../../../redux/features/content_library/contentLibrarySlice'
import { addCollectionLibrary, deleteCollectionLibrary, getListCourseContentLibrary } from '../../../../../../../../../api/repositories'
import { setInvalidToken } from '../../../../../../../../../redux/features/main/invalidTokenSlice'

const useActions = (loadingLP, allJourneyData, id) => {
    const clRefetchJourney = useSelector((state) => state.content_library.clRefetchJourney);
    const dispatch = useDispatch();

    const [currJourneyData, setCurrJourneyData] = useState();
    const [ loadingJourney, setLoadingJourney ] = useState(true)
    const [ loadingAdd, setLoadingAdd ] = useState(true)
    const [ statusAdd, setStatusAdd ] = useState()
    const [ loadingDelete, setLoadingDelete ] = useState(true)
    const [ statusDelete, setStatusDelete ] = useState()

    const url = window.location.pathname;
    const arrId = url.split('/');

    // get one current Journey only
    const getCurrentJourneyAllData = () => {
        const selectedCurrJourney = allJourneyData.find((dataJourney) =>
            (id === parseInt(dataJourney.id))
        )

        setCurrJourneyData(selectedCurrJourney)
        setLoadingJourney(false)
    };

    const fetchDetailJourneyBackRefetch = async() => {

        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])
        // setIdContent(parseInt(arrId[3])) // set Id Content Library


        // setJourneyId(currentId)

        try {
            const { data, status } = await getListCourseContentLibrary(parseInt(arrId[3]), currentId);
            dispatch(setInvalidToken(status))
            dispatch(setJourneyIsCollection(data.is_collection))
        } catch (err) {
            dispatch(setJourneyIsCollection(-1))
        } finally {
            
        }
    };

    const addJourneyToCollection = async(id, type) => {
        setLoadingAdd(true)
        const payloadAddCollection = {
            ref_id : id,
            type : type,
            content_library_id : parseInt(arrId[3]) // id Content Library Academy
        }

        try {
            const { status, message, description, data } = await addCollectionLibrary({data: payloadAddCollection});
            dispatch(setInvalidToken(status))
            setStatusAdd(status)
        } catch (err) {
            console.log("Error Add Collection "+err)
            setLoadingAdd(false)
            setStatusAdd(-1)
        } finally {
            setLoadingAdd(false)   
        }
    }

    const deleteCollection = async(id, type) => {
        setLoadingDelete(true)
        const payloadDelete = {
            ref_id : id,
            type : type
        }

        try {
            const { status, message, description, data } = await deleteCollectionLibrary({data: payloadDelete});
            dispatch(setInvalidToken(status))

            setStatusDelete(status);
        } catch (err) {
            console.log("Error Delete Collection "+err)
            setLoadingDelete(false)
            setStatusDelete(-1)
        } finally {
            setLoadingDelete(false)
        }
    }

    useEffect(() => {
        if(loadingLP === false) getCurrentJourneyAllData()        
    },[loadingLP])

    useEffect(() => {
        if(clRefetchJourney === true) fetchDetailJourneyBackRefetch()
    },[clRefetchJourney])

    return {
        currJourneyData,
        loadingJourney,
        addJourneyToCollection,
        loadingAdd,
        setLoadingAdd,
        statusAdd,
        deleteCollection,
        loadingDelete,
        setLoadingDelete,
        statusDelete
    };
};

export default useActions;