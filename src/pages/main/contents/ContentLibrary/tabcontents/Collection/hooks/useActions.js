import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { getCollectionLibrary, deleteCollectionLibrary, getModuleImageCL } from '../../../../../../../api/repositories';
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'

const useActions = (setDataFilterAllLength, flagChangeTab, filter) => {
    const dispatch = useDispatch()
    const [ loadingCollection, setLoadingCollection ] = useState(true)
    const [ collectionData, setCollectionData ] = useState([]);
    const [ loadingDelete, setLoadingDelete ] = useState(true)
    const [ statusDelete, setStatusDelete ] = useState()
    const [ availableAllCollectionLength, setAvailableAllCollectionLength ] = useState(null);

    const fetchCollection = async() => {
        setLoadingCollection(true);
        setDataFilterAllLength(-1)

        let param;
        switch (filter) {
            case ("allcl"):
                param = ""
                break;
            case ("programcl"):
                param = "?type[0]=journey"
            break;
            case ("coursecl"):
                param = "?type[0]=course"
            break;
            case ("modulecl"):
                param = "?type[0]=module"
            break;
            default:
                param = ""
            }

        try {
            const { data, status } = await getCollectionLibrary(param);
            dispatch(setInvalidToken(status))
            if(status === 200){
                const realData = [...data]

                fetchImageModuleCollection(realData)

                if(filter === 'allcl') {
                    setDataFilterAllLength(data.length)
                } else {
                    setDataFilterAllLength(1)
                }

            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch Collection "+err)
            setLoadingCollection(false)
            setCollectionData([])
        } finally {

        }
    };

    const fetchImageModuleCollection = async(data) => {
        const arrMod = [].concat(...data.filter((item) => {
            return item.type === 'module';
        }))

        const arrModId = [].concat(...arrMod.map((item) => {
            return item.id;
        }))

        let copiedData = [...data];

        const payload = {
            "module_id":[...arrModId]
        }

        try {
            const { status, data } = await getModuleImageCL({data: payload});

            const addThumb = [].concat(...arrMod.map((item, idx) => {
                item["thumbnail"] = data[idx]
                return item
            }))

            // console.log(addThumb[0].thumbnail)

            for(var i=0;i<data.length;i++){
                if(copiedData[i].type === "module"){
                    for(var l=0;l<addThumb.length;l++){
                        if(copiedData[i].id === addThumb[l].id){
                            copiedData[i] = addThumb[l];
                        }
                    }
                }
            }


            setCollectionData(copiedData.reverse()) // LIFO (Last In First Out)
            
        } catch (err) {
            console.log("Error Fetch Image Module Collection "+err)
            setLoadingCollection(false)
            setCollectionData([])
        } finally {
            setLoadingCollection(false)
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

            setStatusDelete(status)
        } catch (err) {
            console.log("Error Delete Collection "+err)
            setLoadingDelete(false)
            setStatusDelete(-1)
        } finally {
            setLoadingDelete(false)
            setAvailableAllCollectionLength(null)
            checkAvailableCollection()
        }
    }

    const checkAvailableCollection = async() => {

        try {
            const { data, status } = await getCollectionLibrary("");
            dispatch(setInvalidToken(status))
            if(status === 200){
                setAvailableAllCollectionLength(data.length)
            }
        } catch (err) {
            console.log("Error fetch Check Available Collection "+err)
        } finally {
            
        }
    }

    useEffect(() => {
        if(flagChangeTab === "collection") fetchCollection()
    },[flagChangeTab, filter]) // trigger fetch when tab changed
    
    return {
        loadingCollection,
        collectionData,
        deleteCollection,
        loadingDelete,
        setLoadingDelete,
        statusDelete,
        availableAllCollectionLength
    };
}

export default useActions;