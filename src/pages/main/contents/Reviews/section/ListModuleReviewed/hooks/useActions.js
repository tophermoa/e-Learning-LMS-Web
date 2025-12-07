import { useState, useEffect } from 'react'
import moment from 'moment'
import 'moment/dist/locale/id'

// for translate
import { useTranslation } from 'react-i18next';

import { getModuleReviewed, deleteModuleReview } from '../../../../../../../api/repositories'
import { useSelector, useDispatch } from 'react-redux'
import { setLoadingAnchorReview, setModuleNeedReview } from '../../../../../../../redux/features/review/reviewSlice'
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'

const useActions = (mainState, titleSelectedModuleDelete) => {
    const { t, i18n } = useTranslation();
    const currSubmitModuleReviewId = useSelector((state) => state.review.currSubmitModuleReviewId)
    const dispatch = useDispatch()

    const localeDate = i18n.language === 'en' ? 'en' : 'id';

    const [ loadingLMReview, setLoadingLMReview ] = useState(false)
    const [ listModuleReviewData, setListModuleReviewData ] = useState([])
    
    const fetchListModuleReviewed = async() => {
        setLoadingLMReview(true);
        dispatch(setLoadingAnchorReview(true))

        try {
            const { data, status } = await getModuleReviewed();
            dispatch(setInvalidToken(status))
            
            if(status === 200){
                setListModuleReviewData(data)
                dispatch(setModuleNeedReview(data.length))
            }
        } catch (err) {
            console.log("Error fetch List Module Review "+err)
            setListModuleReviewData([])
        } finally {
            setLoadingLMReview(false)
            dispatch(setLoadingAnchorReview(false))
        }
    }

    const dateModuleConvert = (data) => {
        if(data !== null && data !== "") {
            return moment(data).locale(localeDate).format("DD MMM YYYY")
        } else {
            return "-"
        }
    }

    const deleteModule = async(module_id) => {
        const payload = {
            cmid: module_id
        }

        console.log(module_id)

        try {
            const { data, status } = await deleteModuleReview({data: payload});
            dispatch(setInvalidToken(status))
            
            if(status === 200){
                fetchListModuleReviewed();
            }
        } catch (err) {
            console.log("Error delete Module Review "+err);
        } finally {
            mainState.setMessageSnack(`Module submission “${titleSelectedModuleDelete}” has been deleted.`)
            mainState.setOpenedSnack(true)
        }
    }
    

    useEffect(() => {
        fetchListModuleReviewed();
    },[currSubmitModuleReviewId])

    return{
        loadingLMReview,
        listModuleReviewData,
        dateModuleConvert,
        deleteModule
    }
}

export default useActions