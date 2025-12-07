import { useState, useEffect } from 'react'
import moment from 'moment'
import 'moment/dist/locale/id'
import { useLocation } from "react-router-dom";
import { getListUserReviewed, getCurrModuleReviewed, reviewSubmit, getModuleReviewedDetail } from '../../../../../../../api/repositories'
import { useDispatch } from 'react-redux'
import { setRefetchAnchorReview } from '../../../../../../../redux/features/review/reviewSlice'
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'
import { reviewdetail, popupDetailCurrNeedReview, popupDetailBefore, popupAcceptReview } from '../constant'

// for translate
import { useTranslation } from 'react-i18next';

const useActions = (setOpenModalSubmit, setOpenModal, setFilterReview, mainState, setObjCombineForLocalStorage, setModuleIdOpened, compForm, clearDataForm, selectedUserId, selectedUserLastSubmission, moduleIdOpened) => {
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch()
    const localeDate = i18n.language === 'en' ? 'en' : 'id';

    const [ loadingLUReview, setLoadingLUReview ] = useState(true)
    const [ listUserReviewData, setListUserReviewData ] = useState([])
    const [ countNeedReview, setCountNeedReview ] = useState(0)
    const [ countApproved, setCountApproved ] = useState(0)
    const [ countDecline, setCountDecline ] = useState(0)
    const [ localData, setLocalData ] = useState([])
    const [ loadingCurrReview, setLoadingCurrReview ] = useState(true)
    const [ currReview, setCurrReview ] = useState([])
    const [ beforeCurrReview, setBeforeCurrReview ] = useState([])
    const [ statePlaceholderPerRow, setStatePlaceholderPerRow ] = useState([])
    const [ stateRequirePerRowTextArea, setStateRequirePerRowTextArea ] = useState([])
    const [ stateOpenPopover, setStateOpenPopover ] = useState([])
    const [ stateMaxCount, setStateMaxCount ] = useState([])
    const [ emptyState, setEmptyState ] = useState('');
    const [ notSubmited, setNotSubmited ] = useState([]);

    const [ overallFeedback, setOverallFeedback ] = useState("")
    const [ statusDecision, setStatusDecision ] = useState(null)

    
    let location = useLocation()

    const pathname = location.pathname;
    const pageArr = pathname.split('/');
    const moduleId = parseInt(pageArr[3])
    const journeyId = parseInt(pageArr[4])
    
    const fetchListUserReviewed = async() => {
        setLoadingLUReview(true);

        try {
            const { data, status } = await getListUserReviewed(moduleId, journeyId);
            dispatch(setInvalidToken(status))
            // const { data, status } = reviewdetail;
            
            if(status === 200){
                concatAllData(data)
            }
            if(data.has_submited.length > 0){
                countTotal(data.has_submited)
            }
        } catch (err) {
            console.log("Error fetch List User Review "+err)
            setListUserReviewData([])
        } finally {
            setLoadingLUReview(false)
        }
    }

    const countTotal = (data) => {
        const needreview = data.filter((item) => 
            (item.status === null)
        )
        const approved = data.filter((item) => 
            (item.status === 1)
        )
        const decline = data.filter((item) => 
            (item.status === 0)
        )
        setCountNeedReview(needreview.length)
        setCountApproved(approved.length)
        setCountDecline(decline.length)
    }

    const concatAllData = (data) => {
        const has_submited = data.has_submited;
        const not_submited = data.not_submited;
        const concat = has_submited.concat(not_submited);

        const firstInitFilterNeedReview = concat.filter((item) => 
            (item.status === null)
        )

        const sortingFirstInit = [].concat(...firstInitFilterNeedReview.sort((a, b) => moment(a.submited) - moment(b.submited))) // FIFO

        setLocalData([...has_submited.concat(not_submited)]);
        setListUserReviewData([...sortingFirstInit]);

        // state not_submited
        setNotSubmited([...not_submited])
    }

    const filterCategory = (category) => {
        setEmptyState("");

        // --- test only ---
        const arr = [
            {
                id:1,
                date: "2024-06-11 07:04:58"
            },
            {
                id:2,
                date: "2024-06-11 07:03:39"
            },
            {
                id:3,
                date: "2024-06-12 08:02:39"
            },
            {
                
                id:4,
                date: "2024-06-10 10:10:39"
            },
            {
                id:5,
                date: "2024-06-11 05:09:39"
            }
        ]
        const sortingFIFO = [].concat(...arr.sort((a, b) => moment(a.date) - moment(b.date))) // 4,5,2,1,3
        const sortingLIFO = [].concat(...arr.sort((a, b) => moment(b.date) - moment(a.date))) // 3,1,2,5,4
        // console.log(sortingFIFO)
        // --- test only ---

        // note
        // FIFO = First In First Out
        // First submit appear in the top of array. Or in most front of array (ascending)

        // LIFO = Last In First Out
        // Last submit appear in the top of array. Or in most front of array (descending)

        switch (category) {
            case "need_review":{
                const filtering = localData.filter((itemFilter) => 
                    (itemFilter.status === null)
                )
                const sortReview = [].concat(...filtering.sort((a, b) => moment(a.submited) - moment(b.submited))) // FIFO
                
                setListUserReviewData([...sortReview]);
                setFilterReview('need_review')
            } break;
            case "approved":{
                const filtering = localData.filter((itemFilter) => 
                    (itemFilter.status === 1)
                )

                const sortApproved = [].concat(...filtering.sort((a, b) => moment(b.submited) - moment(a.submited))) // LIFO
                setListUserReviewData([...sortApproved])
                setFilterReview('approved')
            } break;
            case "decline":{
                const filtering = localData.filter((itemFilter) => 
                    (itemFilter.status === 0)
                )

                const sortDecline = [].concat(...filtering.sort((a, b) => moment(b.submited) - moment(a.submited))) // LIFO
                setListUserReviewData([...sortDecline])
                setFilterReview('decline')
            } break;
            case "all":{
                // need review
                const needReviewFilt = localData.filter((itemFilter) => 
                    (itemFilter.status === null)
                )
                const needReviewAll = [].concat(...needReviewFilt.sort((a, b) => moment(a.submited) - moment(b.submited))) // FIFO

                // decline
                const declineFilt = localData.filter((itemFilter) => 
                    (itemFilter.status === 0)
                )
                const declineAll = [].concat(...declineFilt.sort((a, b) => moment(b.submited) - moment(a.submited))) // LIFO

                // approved
                const approvedFilt = localData.filter((itemFilter) => 
                    (itemFilter.status === 1)
                )
                const approvedAll = [].concat(...approvedFilt.sort((a, b) => moment(b.submited) - moment(a.submited))) // LIFO

                // not_submit
                const not_submit_arr = [].concat(...notSubmited.sort((a, b) => a.fullname.localeCompare(b.fullname)));

                const allFilt = [].concat.apply([], [not_submit_arr, needReviewAll, declineAll, approvedAll])

                setListUserReviewData([...allFilt]);
                setFilterReview('all')
            } break;
            default:
                const filtering = localData.filter((itemFilter) => 
                    (itemFilter.status === null)
                )
                setListUserReviewData([...filtering])
                setFilterReview('need_review')
        }
    }

    const dateModuleConvert = (data) => {
        const timeDay = moment(data).locale(localeDate).format("DD MMM YYYY")
        const timePart = moment(data).locale(localeDate).format("HH:mm");
        return `${timeDay}  ${timePart}`;
    }

    const fetchAlreadyModuleReview = async(user_id) => {
        setLoadingCurrReview(true);

        let flagGetData = 0 // last submission

        try {
            const { data, status } = await getModuleReviewedDetail(moduleId, user_id, flagGetData);
            // const { data, status } = popupAcceptReview;
            
            dispatch(setInvalidToken(status))
            
            if(status === 200){
                getLastChallengeId(data)

            }
        } catch (err) {
            console.log("Error fetch Done Module Review "+err)
            setCurrReview([])
        } finally {
            setLoadingCurrReview(false);
        }
    }

    const fetchCurrentModuleReview = async(user_id) => {
        setLoadingCurrReview(true);

        let flagGetData = 0 // last submission

        try {
            const { data, status } = await getModuleReviewedDetail(moduleId, user_id, flagGetData);
            // const { data, status } = popupDetailCurrNeedReview;
            
            dispatch(setInvalidToken(status))
            
            if(status === 200){
                getLastChallengeId(data)
                getBeforeLastChallengeId(data)

            }
        } catch (err) {
            console.log("Error fetch Current Module Review "+err)
            setCurrReview([])
        } finally {
            fetchReviewBefore(user_id)
        }
    }
    const fetchReviewBefore = async(user_id) => {

        let flagGetData = 1 // previous submission

        try {
            const { data, status } = await getModuleReviewedDetail(moduleId, user_id, flagGetData);
            // const { data, status } = popupDetailBefore;
            
            dispatch(setInvalidToken(status))
            
            if(status === 200){
                getBeforeLastChallengeId(data)

            }
        } catch (err) {
            console.log("Error fetch Before Module Review "+err)
            setCurrReview([])
        } finally {
            setLoadingCurrReview(false)
        }
    }

    const getLastChallengeId = (data) => {
        var array = data.review;
    
        const stageGroupReview = array.sort((first, second) => first.stage - second.stage)

        let counterIncrement = 0;
        for(var x=0;x<stageGroupReview.length;x++){
            for(var t=0;t<stageGroupReview[x].answers.length;t++){
                stageGroupReview[x].answers[t]["incrementNumber"] = counterIncrement; // for Popover requirement index
                counterIncrement++
            }
        }

        // console.log(stageGroupReview);
        setCurrReview([...stageGroupReview])
        setStatePlaceholderPerRow(new Array(stageGroupReview.length)) // set empty array length for placeholder
        setStateRequirePerRowTextArea(new Array(stageGroupReview.length)); // set empty array length for textarea required
        
        setStateMaxCount(new Array(stageGroupReview.length)) // set empty array length for maxCount length state
        
        let countAnsForPopOver = []
        for(var i=0;i<stageGroupReview.length;i++){
            for(var l=0;l<stageGroupReview[i].answers.length;l++){
                countAnsForPopOver.push(stageGroupReview[i].answers[l])
            }
        }
        
        setStateOpenPopover(new Array(countAnsForPopOver.length)) // set empty array length for popover open state

        setOverallFeedback(data.feedback) // set overall feedback
    }

    const getBeforeLastChallengeId = (data) => {
        var array = data.review;
    
        const stageGroupReviewBefore = array.sort((first, second) => first.stage - second.stage)

        let counterIncrementBefore = 0;
        for(var x=0;x<stageGroupReviewBefore.length;x++){
            for(var t=0;t<stageGroupReviewBefore[x].answers.length;t++){
                stageGroupReviewBefore[x].answers[t]["incrementNumber"] = counterIncrementBefore; // for Popover requirement index
                counterIncrementBefore++
            }
        }

        // console.log(stageGroupReviewBefore);
        setBeforeCurrReview([...stageGroupReviewBefore])
    }

    // const getBeforeLastChallengeIdOld = (data) => {
    //     var array = data;
    //     var largest = 0;

    //     for (let i=0; i < array.length; i++) {
    //         if (array[i].challenge_id > largest) {
    //             largest = parseInt(array[i].challenge_id);
    //         }
    //     }

    //     const beforeLastDataReview = array.filter((item) => 
    //         (parseInt(item.challenge_id) === (largest - 1))
    //     ).sort((first, second) => first.activityid - second.activityid)

    //     // console.log(beforeLastDataReview);
    //     setBeforeCurrReview([...beforeLastDataReview])
    // }

    const submitReview = async(dataSubmitted) => {
        dispatch(setRefetchAnchorReview(null))

        const dataPayload = dataSubmitted;

        // add action_status payload
        dataPayload.action_status = parseInt(statusDecision);
        
        console.log(dataPayload)

        try {
            const { status, message, data } = await reviewSubmit({data: dataPayload});
            dispatch(setInvalidToken(status))
            if(status === 200){
                setOpenModalSubmit(false)
                setOpenModal(false)
            }
        } catch (err) {
            console.log("Error Post Submit Review "+err)
            mainState.setMessageSnack('Review failed submit. Please check! '+err)
            mainState.setOpenedSnack(true)
        } finally {
            dispatch(setRefetchAnchorReview(parseInt(moduleId)));
            setTimeout(() => document.getElementsByClassName('content-form-review')[0].scrollTo(0, 0), 100);
            mainState.setMessageSnack(t('feature.feature_reviews.popup_confirm.review_successful'))
            mainState.setOpenedSnack(true)

            
            setObjCombineForLocalStorage({}) // reset state localStorage save
            setModuleIdOpened(0) // reset state localStorage save
            compForm.resetFields() // Reset ke initialValues
            clearDataForm("form_"+selectedUserId+"-"+selectedUserLastSubmission+"-"+moduleIdOpened) // clear localStorage based on datauser id
        }
    }

    useEffect(() => {
        const path = location.pathname;
        // const page = path.split('/');
        
        if(path.indexOf('reviews/module') > -1) {
            fetchListUserReviewed()
            setFilterReview('need_review')
        }
    },[location])
    
    return{
        loadingLUReview,
        listUserReviewData,
        dateModuleConvert,
        countNeedReview,
        countApproved,
        countDecline,
        filterCategory,
        localData,
        fetchCurrentModuleReview,
        loadingCurrReview,
        currReview,
        beforeCurrReview,
        statePlaceholderPerRow,
        setStatePlaceholderPerRow,
        stateRequirePerRowTextArea,
        setStateRequirePerRowTextArea,
        submitReview,
        stateOpenPopover,
        setStateOpenPopover,
        moduleId,
        stateMaxCount,
        setStateMaxCount,
        emptyState,
        setEmptyState,
        fetchAlreadyModuleReview,
        overallFeedback,
        setStatusDecision
    }
}

export default useActions