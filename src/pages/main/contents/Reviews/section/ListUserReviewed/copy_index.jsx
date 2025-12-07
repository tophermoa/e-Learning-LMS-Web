import React, { useState, useEffect } from 'react'
import { Row, Col, Button, Image, Card, Radio, Modal, Form, Input, Popover, Divider } from 'antd'
import { LoadingOutlined, CloseOutlined } from "@ant-design/icons";
import { Outlet, useOutletContext, useLocation } from "react-router-dom";

import { Loader } from "../../../../../../components/Loader";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import { colorBorderInputForm, ColorSecondary, headBadgeNot100, headBadge100, backgroundCard, ColorPrimary, ColorTertiari, colorTextTitle, colorAlertRedDark, textTitleMyLearningJourney, colorTextDesc, colorTransparentBackgroundGrey } from '../../../../../../config/constant/color/index'

import ModalCloseFormReview from '../../../../../../components/ModalCloseFormReview'
import ModalIncompleteReview from '../../../../../../components/ModalIncompleteReview'
import ModalConfirmSubmitReview from '../../../../../../components/ModalConfirmSubmitReview'
import useActions from './hooks/useActions'

// for translate
import { useTranslation } from 'react-i18next';

import styles from './styles'

import PreviousPopoverReview from '../../../../../../assets/images/custom_svgs/PreviousPopoverReview'
import ic_accepted_review from '../../../../../../assets/images/svgs/ic_accepted_review.svg'
import ic_declined_review from '../../../../../../assets/images/svgs/ic_declined_review.svg'
import ic_rejected_item_review from '../../../../../../assets/images/svgs/ic_rejected_item_review.svg'
import ic_accepted_item_review from '../../../../../../assets/images/svgs/ic_accepted_item_review.svg'

const { TextArea } = Input;

const ListUserReviewed = () => {
    const { t, i18n } = useTranslation();

    const [
        loading,
        userData,
        totalJourney,
        totalJourneyCompleted,
        allJourneyData,
        listJourney,
        listCourse,
        mainState
    ] = useOutletContext();

    let location = useLocation()
    

    const [ openModal, setOpenModal ] = useState(false)
    const [value, setValue] = useState(1);
    const [ selectedModuleTitle, setSelectedModuleTitle ] = useState()
    const [ selectedUserFullName, setSelectedUserFullName ] = useState()
    const [ selectedUserName, setSelectedUserName ] = useState()
    const [ selectedUserLastSubmission, setSelectedUserLastSubmission ] = useState()
    const [ selectedSubmitDate, setSelectedSubmitDate ] = useState()
    const [ openModalQuit, setOpenModalQuit ] = useState(false)
    const [ openModalIncomplete, setOpenModalIncomplete ] = useState(false)
    const [ openModalSubmit, setOpenModalSubmit ] = useState(false);
    const [ submissionStat, setSubmissionStat ] = useState('')
    const [ objSubmitted, setObjSubmitted ] = useState([])
    const [ openModalPreview, setOpenModalPreview ] = useState(false)
    const [ statusCurrModal, setStatusCurrModal ] = useState()
    const [ countAccepted, setCountAccepted ] = useState(0)
    const [ countRejected, setCountRejected ] = useState(0)
    const [ stateMaxCountOverall, setStateMaxCountOverall ] = useState()
    const [ filterReview, setFilterReview ] = useState("need_review")
    const [ selectedUserId, setSelectedUserId ] = useState()
    const [ isScroll, setIsScroll ] = useState(false)
  

    const { 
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
        setEmptyState
     } = useActions(setOpenModalSubmit, setOpenModal, setFilterReview, mainState);

     const radioData =[
        {
            key:1,
            text:<>
                <span>{t('feature.feature_reviews.anchor.need_review')}</span> <span>({loadingLUReview ? <LoadingOutlined style={styles.margin0} spin/> : countNeedReview})</span>
            </>,
            id:"radio-btn-need-review-review",
            value:'need_review'
        },
        {
            key:2,
            text:<>
                <span>{t('feature.feature_reviews.anchor.declined')}</span> <span>({loadingLUReview ? <LoadingOutlined style={styles.margin0} spin/> : countDecline})</span>
            </>,
            id:"radio-btn-decline-review",
            value:'decline'
        },
        {
            key:3,
            text:<>
            <span>{t('feature.feature_reviews.anchor.approved')}</span> <span>({loadingLUReview ? <LoadingOutlined style={styles.margin0} spin/> : countApproved})</span>
        </>,
            id:"radio-btn-approved-review",
            value:'approved'
        },
        {
            key:4,
            text:<>
                <span>{t('feature.feature_reviews.anchor.all')}</span> <span>({loadingLUReview ? <LoadingOutlined style={styles.margin0} spin/> : localData.length})</span>
            </>,
            id:"radio-btn-all-review",
            value:'all'
        }
    ]

    const statusReview = (status) => {
        if(status === null) return <span style={styles.needReviewSpan}>{t('feature.feature_reviews.anchor.need_review')}</span>
        if(status === 1) return <span style={styles.notNeedReviewSpan}>{t('feature.feature_reviews.anchor.approved')}</span>
        if(status === 0) return <span style={styles.notNeedReviewSpan}>{t('feature.feature_reviews.anchor.declined')}</span>
    }

    const listUserClicked = (status, user_id, data_user) => {
        if(status !== undefined && status !== ""){
            fetchCurrentModuleReview(user_id)
            setStatusCurrModal(status)
            if(status === null) {
                setOpenModal(!openModal);
            } else {
                setOpenModalPreview(!openModalPreview)
            }
            setSelectedUserId(data_user.user_id)
            setSelectedUserFullName(data_user.fullname)
            setSelectedUserName(data_user.username)
            setSelectedUserLastSubmission(data_user.last_submission)
            setSelectedSubmitDate(dateModuleConvert(data_user.submited))

            document.querySelectorAll('.card-module-review').forEach((e, idx) => {if(e.classList.contains('active')) {
                const childElement = e.querySelector('.card-title-module-review');
                setSelectedModuleTitle(childElement.innerHTML);
            }})
        }
    }

    const countAcceptReject = () => {
        var countAcceptedVar = 0;
        var countRejectedVar = 0
        for(var i=0;i<currReview.length;i++){
            if(currReview[i].status === 1) countAcceptedVar++
            if(currReview[i].status === 0) countRejectedVar++
        }
        setCountAccepted(countAcceptedVar);
        setCountRejected(countRejectedVar);
    }

    const onChange = (e) => {
        // console.log('radio checked', e.target);
        setValue(e.target.value);

        const radioName = e.target.name;
        const radioArrName = radioName.split("-")

        const arr = [...statePlaceholderPerRow]

        // radioArrName[3] get row index from radio name on split 3 (feedback-status-id-index)
        if(e.target.value === 100) arr[parseInt(radioArrName[3])] = t('feature.feature_reviews.popup_review.give_reason_optional')
        if(e.target.value === 0) arr[parseInt(radioArrName[3])] = t('feature.feature_reviews.popup_review.give_reason_mandatory')
        setStatePlaceholderPerRow([...arr])
    };

    const onFinish = (values) => {
        // console.log('Success:', values);
        const objData = values;
        var arrObjSubmit = []
        var arrObjComment = []
        var arrObjStatus = []
        var arrObjOverallFeedback = []

        // separate value into 2 array (comment and status)
        for (var key in objData) {
            if(key.indexOf('comment') > -1){
                const tempObj = {}
                tempObj[key] = objData[key]
                arrObjComment.push(tempObj)
            }
            if(key.indexOf('status') > -1){
                const tempObj = {}
                tempObj[key] = objData[key]
                arrObjStatus.push(tempObj)
            } if(key.indexOf('overall-feedback') > -1){
                arrObjOverallFeedback.push(objData[key])
            }
        }

        // combine 2 array (comment and status) into 1 object
        for(var i=0;i<arrObjComment.length;i++){
            const currObjCom = arrObjComment[i]
            const getTheKeyProperty = Object.keys(currObjCom)[0] // get key property obj
            const arraysplitobj = getTheKeyProperty.split('-')

            for(var l=0;l<arrObjStatus.length;l++){
                const currObjStat = arrObjStatus[l]
                const getTheKeyPropertyStatus = Object.keys(currObjStat)[0] // get key property obj

                // condition if 12345 is in feedback-status-12345-index ?
                if(getTheKeyPropertyStatus.indexOf(parseInt(arraysplitobj[2])) > -1){
                    // create new temporary obj
                    const newObjCurr = {}

                    newObjCurr["id"] = parseInt(arraysplitobj[2]) // ID per row
                    newObjCurr["status"] = currObjStat[getTheKeyPropertyStatus]
                    newObjCurr["comment"] = currObjCom[getTheKeyProperty] !== undefined ? currObjCom[getTheKeyProperty] : ""
                    newObjCurr["all_feedback"] = arrObjOverallFeedback[0]
                    
                    arrObjSubmit.push(newObjCurr)
                }
            }
        }

        // console.log(arrObjSubmit)
        setObjSubmitted([...arrObjSubmit])

        var flagDeclined = 0;
        for(var i=0;i<arrObjSubmit.length;i++){
            if(arrObjSubmit[i].status === 0){
                flagDeclined = 1
            }
        }
        if(flagDeclined === 1) {
            setSubmissionStat('Declined')
        } else {
            setSubmissionStat('Approved')
        }
        setOpenModalSubmit(true)

    };
    const onFinishFailed = (errorInfo) => {
        // console.log('Failed:', errorInfo);
        setOpenModalIncomplete(true)

    };

    const onValuesChange = (values) => {
        const objData = values
        const arrStateRequireTextArea = [...stateRequirePerRowTextArea]
        

        for (var key in objData) {
            const objKey = key

            if(objKey.indexOf('feedback-status') > -1){
                if(objData[key] !== undefined){
                    const arrObjKey = objKey.split("-")

                    if(objData[key] === 100) {
                        // get row index on split 3 (feedback-status-id-index)
                        arrStateRequireTextArea[parseInt(arrObjKey[3])] = false;
                        setStateRequirePerRowTextArea([...arrStateRequireTextArea])
                    } else {
                        arrStateRequireTextArea[parseInt(arrObjKey[3])] = true;
                        setStateRequirePerRowTextArea([...arrStateRequireTextArea])
                    }
                }
            }
            // console.log(objKey)
        }
    }

    const onFieldsChange = (values, e) => {
        const typeField = values[0].name[0]
        if(typeField.indexOf('feedback-status') > -1){
            const arrTypeFields = typeField.split('-')
            const valueVal = values[0].value;
            const arrStateRequireTextArea = [...stateRequirePerRowTextArea]

            if(valueVal === 100){
                // get row index on split 3 (feedback-status-id-index)
                arrStateRequireTextArea[parseInt(arrTypeFields[3])] = false;
                setStateRequirePerRowTextArea([...arrStateRequireTextArea])
            } else {
                arrStateRequireTextArea[parseInt(arrTypeFields[3])] = true;
                setStateRequirePerRowTextArea([...arrStateRequireTextArea])
            }
            
        }
    }

    const renderPopoverContent = (item) => {
        if(item !== undefined && item.answer_type !== undefined && item.answer_type !== null){
            if(item.answer_type === 1 || item.answer_type === 3){
                // alert("asd")
                return <div style={styles.linkTypePopover} dangerouslySetInnerHTML={{
                    __html: item.answer_type === 6 ? convertLink6(item.answer_text, "file_answer") : convertLink(convertEnter(item.answer_text))
                }}></div>
            }
            if(item.answer_type === 2){
                // alert("dsa")
                return <Image preview={false} width={461} height={290} fallback={defaultImage} src={item.answer_text} style={styles.imagePopover} />
            }
        } else {
            // alert("asas")
            console.log(item)
            return <></>
        }
    }

    const zoomImageFunc = () => {
            
        if(document.querySelector(".body-form-review") !== undefined){
            let form = document.querySelector(".body-form-review");
    
            form.onmousemove = function(e) {
                e.target.style.setProperty('--x',(100*e.offsetX/e.target.offsetWidth)+'%');
                e.target.style.setProperty('--y',(100*e.offsetY/e.target.offsetHeight)+'%'); 
            }
    
        } else {
            zoomImageFunc()
        }
    }

    const zoomImagePopoverFunc = () => {
        let popover = document.querySelector(".main-body");
    
        popover.onmousemove = function(e) {
            e.target.style.setProperty('--x',(100*e.offsetX/e.target.offsetWidth)+'%');
            e.target.style.setProperty('--y',(100*e.offsetY/e.target.offsetHeight)+'%'); 
        }
    }

    const zoomImageFuncPreview = () => {
            
        if(document.querySelector(".body-preview-review") !== undefined){
            let form = document.querySelector(".body-preview-review");
    
            form.onmousemove = function(e) {
                e.target.style.setProperty('--x',(100*e.offsetX/e.target.offsetWidth)+'%');
                e.target.style.setProperty('--y',(100*e.offsetY/e.target.offsetHeight)+'%'); 
            }
    
        } else {
            zoomImageFuncPreview()
        }
    }

    const handleOpenChangePopover = (e, index) => {
        const tempArrPopover = [...stateOpenPopover];
        tempArrPopover[index] = e;
        setStateOpenPopover([...tempArrPopover]);
    }

    const handleExceedCount = (e, index) => {
        const temptExceed = [...stateMaxCount]
        const val = e.target.value
        const lengthval = val.length
        const stat = lengthval >= 200 ? 1 : null
        
        temptExceed[index] = stat
        setStateMaxCount([...temptExceed])
    }

    const handleOverallOnChange = (e) => {
        const val = e.target.value
        const vallength = val.length

        if(vallength >= 200){
            setStateMaxCountOverall(1)
        } else {
            setStateMaxCountOverall(0)
        }
    }

    const convertEnter = (desc) => {
        const replacer = desc.replace(/(?:\r\n|\r|\n)/g, '\n')
        
        return replacer
    }
    
    const convertLink = (desc) => {
        var urlRegex = /(https?:\/\/[^\s]+)/g;
        return desc.replace(urlRegex, function(url) {
          return '<a target="_blank" rel="noopener noreferrer" href="' + url + '">' + url + '</a>';
        })
    }

    const convertLink6 = (desc, file_name) => {
        var urlRegex = /(https?:\/\/[^\s]+)/g;
        var lastName = desc.substring(desc.lastIndexOf('/')+1);
        var filename = file_name !== undefined && file_name !== null && file_name !== "" ? file_name : lastName;
        return desc.replace(urlRegex, function(url) {
          return '<a target="_blank" rel="noopener noreferrer" href="' + url + '">' + filename + '</a>';
        })
    }

    useEffect(() => {
        if(openModal === true && loadingCurrReview === false) zoomImageFunc()
        if(openModalPreview === true && loadingCurrReview === false) zoomImageFuncPreview()
    },[loadingCurrReview])

    useEffect(() => {
        if(loadingCurrReview === false && openModalPreview === true) countAcceptReject()
    },[loadingCurrReview])

    useEffect(() => {
        if(filterReview === 'approved' && countApproved === 0) setEmptyState(t('feature.feature_reviews.empty_state.no_submissions_approved'));
        if(filterReview === 'decline' && countDecline === 0) setEmptyState(t('feature.feature_reviews.empty_state.no_submissions_declined'));
        if(filterReview === 'need_review' && countNeedReview === 0) setEmptyState(t('feature.feature_reviews.empty_state.no_submissions_need_review'));

        var div = document.getElementById('row-list-user');

        var hasVerticalScrollbar = div.scrollHeight > div.clientHeight;

        if(hasVerticalScrollbar){
            setIsScroll(true);
        } else {
            setIsScroll(false);
        }
    },[filterReview])

    useEffect(() => {
        const path = location.pathname;
        
        if(path.indexOf('reviews/module') > -1) {
            var div = document.getElementById('row-list-user');

            var hasVerticalScrollbar = div.scrollHeight > div.clientHeight;

            if(hasVerticalScrollbar){
                setIsScroll(true);
            } else {
                setIsScroll(false);
            }
        }
    },[location])

    return(
        <>
            <Card className='card-list-user-reviewed' bodyStyle={styles.bodyStyle} style={styles.cardStyle}>
                <Row className='filter-review-list-user-wrapper' style={{display:"flex",flexDirection:"column",alignItems:"flex-end",marginBottom:24,paddingRight:isScroll === true ? 25 : 20}}>
                    <div style={styles.fontweight500}>
                        <span style={styles.filterStyle}>{t('feature.feature_reviews.anchor.filter')}</span>
                        <Radio.Group className='radio-button-review' value={filterReview} defaultValue="need_review" buttonStyle='outline' size='middle' onChange={(e) => { filterCategory(e.target.value) }}>
                            {radioData.map((item, index) => (
                                <Radio.Button
                                    key={item.key} 
                                    value={item.value}
                                    style={{
                                        textAlign:"center",
                                        minWidth:"110px",
                                        borderColor:ColorPrimary,
                                        marginRight:index < (radioData.length - 1) ? 10 : 0,
                                        borderRadius:"50px",
                                        color:ColorPrimary
                                    }}
                                >
                                    <span id={item.id}>{item.text}</span>
                                </Radio.Button>
                            ))}
                        </Radio.Group>
                    </div>
                </Row>
                <Row className='list-user-wrapper' id='row-list-user' style={styles.listUserWrapper}>
                    {
                        loadingLUReview ? <Loader /> :
                        listUserReviewData && listUserReviewData.length > 0 ?
                        listUserReviewData.map((item, index) => (
                            <div name={item.status === 1 ? 'btn-approved-team-review' : item.status === 0 ? 'btn-declined-team-review' : item.status === undefined ? '' : 'btn-need-review-review'} className={`list-user ${item.status !== undefined && item.status !== "" ? '' : 'not_submited' }`} key={index} onClick={() => listUserClicked(item.status, item.user_id, item)} style={{borderBlockStart:`1px solid ${colorTransparentBackgroundGrey}`,padding:`${index === 0 ? '0 0 18px 0' : index === (listUserReviewData.length - 1) ? '18px 0 0 0' : '18px 0'}`,display:"flex",flexDirection:"row",alignItems:"center",width:"100%"}}>
                                <div className='user-identity' style={styles.userIdentity}>
                                    <div style={styles.userFullname} className='fullname'>
                                        {item.fullname}
                                    </div>
                                    <div style={styles.textColorGrey}>
                                        {item.username}
                                    </div>
                                </div>
                                <div className='user-submission' style={styles.userSubmission}>
                                    <div>
                                        <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submission')}</span> <span style={styles.fontweight500}>
                                            {
                                                item.last_submission !== undefined && item.last_submission !== null ?
                                                <>
                                                    #{item.last_submission}
                                                </>
                                                :
                                                <>
                                                    -
                                                </>
                                            }
                                        </span>
                                    </div>
                                    <div>
                                        <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submitted_on')}</span> <span style={styles.fontweight500}>
                                            {
                                                item.submited !== undefined && item.submited !== null ?
                                                dateModuleConvert(item.submited)
                                                :
                                                <>
                                                    -
                                                </>
                                            }
                                        </span>
                                    </div>
                                </div>
                                <div data-index={index} className='submission-status' style={styles.width20}>
                                    <div style={styles.statusReview}>
                                        {statusReview(item.status)}
                                    </div>
                                </div>
                            </div>
                        ))
                        :
                        <div style={styles.emptyStateWrapper}>
                            {emptyState}
                        </div>
                    }
                </Row>
            </Card>

            <Modal 
                className='modal-form-review'
                open={openModal}
                maskClosable={false}
                closeIcon={
                    <div style={{padding:'5px 9px', background:backgroundCard, borderRadius:'50%', border:'none'}}
                        id="btn-modal-close-form-review"
                    >
                        <CloseOutlined style={{color:colorTextDesc, fontSize:'14px'}}/>
                    </div>
                }
                width={770}
                onCancel={() => {
                    // setOpenModal(!openModal)
                    setOpenModalQuit(true)
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={{borderRadius:"24px"}}
            >
                <div className='header-review' style={{borderTopLeftRadius:16,borderTopRightRadius:16,padding:"22px 20px 20px 20px",background:ColorSecondary}}>
                    <div className='title-review' style={{fontSize:16,fontWeight:500,color:ColorPrimary,marginBottom:10}}>
                        {selectedModuleTitle}
                    </div>
                    <div className='submission-info-review' style={{display:"flex",justifyContent:"flex-start",fontSize:14}}>
                        <div style={{marginRight:84}}>
                            <div style={styles.fontweight500}>
                                {selectedUserFullName}
                            </div>
                            <div style={styles.textColorGrey}>
                                {selectedUserName}
                            </div>
                        </div>
                        <div>
                            <div>
                                <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submission')}</span> <span style={styles.fontweight500}>#{selectedUserLastSubmission}</span>
                            </div>
                            <div>
                                <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submitted_on')}</span> <span style={styles.fontweight500}>{selectedSubmitDate}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Form 
                    className='body-form-review'
                    style={{padding:"32px 0 32px 32px"}}
                    name="basic"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    onValuesChange={onValuesChange}
                    // onFieldsChange={onFieldsChange}
                >
                    <div className='padding-right content-form-review' style={{paddingRight:32,overflowY:"auto",overflowX:"hidden",height:"auto",maxHeight:"calc(100vh - 251px)"}}>
                        {
                            currReview && currReview.length > 0 ?
                            currReview.map((itemStage, index) => {
                                return <div className='stage-group-wrapper' key={index} name={`stage-group-wrapper-${itemStage.review_id}-${itemStage.stage}`}>
                                    {
                                        // if answer more than 1 (different wrapper for PopOver)
                                        itemStage.answers.length > 1 ? (
                                            itemStage.answers.map((itemAns, indexAns) => (
                                                <div key={indexAns}>
                                                    {/* if type is text or html */}
                                                    {itemAns.answer_type === 1 || itemAns.answer_type === 3 ?
                                                        <Form.Item
                                                            key={indexAns}
                                                            className='item-answer-review'
                                                        >
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:8}}
                                                            >
                                                                {/* activity question */}
                                                            </div>
                                                            <div 
                                                                className='activity-answer-review'
                                                                dangerouslySetInnerHTML={{
                                                                    __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_answer") : convertLink(convertEnter(itemAns.answer_text))
                                                                }}
                                                                style={{fontSize:14,color:colorTextDesc,whiteSpace: 'pre-wrap'}}
                                                            >
                                                                {/* activity answer */}
                                                            </div>
                                                            <div className='previous-wrapper' style={{display:"flex",justifyContent:"flex-end",marginBottom:0,marginTop:11}}>
                                                                <div className='previous-answer' style={{
                                                                        display:beforeCurrReview.length > 0 ? 'block' : 'none'
                                                                    }}
                                                                >
                                                                    <Popover content={renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])} trigger="click" placement='right' onOpenChange={(e) => handleOpenChangePopover(e, itemAns.incrementNumber)} onClick={() => zoomImagePopoverFunc()}>
                                                                        <div style={{display:'flex',alignItems:'center'}}>
                                                                            <div style={{marginRight:6}}>
                                                                                <PreviousPopoverReview fill={stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle} />
                                                                            </div>
                                                                            <div style={{fontSize:14,fontWeight:500,color:stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle}}>
                                                                                {
                                                                                    stateOpenPopover[itemAns.incrementNumber] === true ? 
                                                                                    t('feature.feature_reviews.popup_review.close_previous_answer')
                                                                                    : 
                                                                                    t('feature.feature_reviews.popup_review.see_previous_answer')
                                                                                }
                                                                            </div>
                                                                        </div>
                                                                    </Popover>
                                                                </div>
                                                            </div>
                                                        </Form.Item>
                                                    :
                                                    // if type is image
                                                        <Form.Item
                                                            key={indexAns}
                                                            className='item-answer-review'
                                                        >
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:8}}
                                                            >
                                                                {/* activity question */}
                                                            </div>
                                                            <div className='activity-answer-review' style={{fontSize:14,color:colorTextDesc,paddingLeft:15}}>
                                                                {/* activity answer */}
                                                                <Image className='image-review' preview={false} width={475} height={300} fallback={defaultImage} src={itemAns.answer_text} style={{borderRadius:8,objectFit:"contain"}} />
                                                            </div>
                                                            <div className='previous-wrapper' style={{display:"flex",justifyContent:"flex-end",marginBottom:0,marginTop:11,width:475}}>
                                                                <div className='previous-answer' style={{
                                                                        display:beforeCurrReview.length > 0 ? 'block' : 'none'
                                                                    }}
                                                                >
                                                                    <Popover content={renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])} trigger="click" align={{ offset: [-40, -15] }} placement='topLeft' onOpenChange={(e) => handleOpenChangePopover(e, itemAns.incrementNumber)} onClick={() => zoomImagePopoverFunc()}>
                                                                        <div style={{display:'flex',alignItems:'center'}}>
                                                                            <div style={{marginRight:6}}>
                                                                                <PreviousPopoverReview fill={stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle} />
                                                                            </div>
                                                                            <div style={{fontSize:14,fontWeight:500,color:stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle}}>
                                                                                {
                                                                                    stateOpenPopover[itemAns.incrementNumber] === true ? 
                                                                                    t('feature.feature_reviews.popup_review.close_previous_answer')
                                                                                    : 
                                                                                    t('feature.feature_reviews.popup_review.see_previous_answer')
                                                                                }
                                                                            </div>
                                                                        </div>
                                                                    </Popover>
                                                                </div>
                                                            </div>
                                                        </Form.Item>
                                                    }
                                                </div> 
                                            ))
                                        ) : 
                                        (
                                            // if answer only 1 (same wrapper for PopOver)
                                            itemStage.answers.map((itemAns, indexAns) => (
                                                <div key={indexAns}>
                                                    {/* if type is text or html */}
                                                    {itemAns.answer_type === 1 || itemAns.answer_type === 3 ?
                                                            <Form.Item
                                                                key={indexAns}
                                                                className='item-answer-review'
                                                                style={{marginBottom:0}}
                                                            >
                                                                <div
                                                                    dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                    className='activity-question-review'
                                                                    style={{fontWeight:500,fontSize:14,marginBottom:8}}
                                                                >
                                                                    {/* activity question */}
                                                                </div>
                                                                <div 
                                                                    className='activity-answer-review'
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_answer") : convertLink(convertEnter(itemAns.answer_text))
                                                                    }}
                                                                    style={{fontSize:14,color:colorTextDesc,whiteSpace: 'pre-wrap'}}
                                                                >
                                                                    {/* activity answer */}
                                                                </div>
                                                                <div className='previous-wrapper' style={{display:"flex",justifyContent:"flex-end",marginBottom:0,marginTop:11}}>
                                                                    <div className='previous-answer' style={{
                                                                            display:beforeCurrReview.length > 0 ? 'block' : 'none'
                                                                        }}
                                                                    >
                                                                        <Popover content={renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])} trigger="click" placement='right' onOpenChange={(e) => handleOpenChangePopover(e, itemAns.incrementNumber)} onClick={() => zoomImagePopoverFunc()}>
                                                                            <div style={{display:'flex',alignItems:'center'}}>
                                                                                <div style={{marginRight:6}}>
                                                                                    <PreviousPopoverReview fill={stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle} />
                                                                                </div>
                                                                                <div style={{fontSize:14,fontWeight:500,color:stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle}}>
                                                                                    {
                                                                                        stateOpenPopover[itemAns.incrementNumber] === true ? 
                                                                                        t('feature.feature_reviews.popup_review.close_previous_answer')
                                                                                        : 
                                                                                        t('feature.feature_reviews.popup_review.see_previous_answer')
                                                                                    }
                                                                                </div>
                                                                            </div>
                                                                        </Popover>
                                                                    </div>
                                                                </div>
                                                            </Form.Item>
                                                        :
                                                        // if type is image
                                                            <Form.Item
                                                                key={indexAns}
                                                                className='item-answer-review'
                                                                style={{marginBottom:0}}
                                                            >
                                                                <div
                                                                    dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                    className='activity-question-review'
                                                                    style={{fontWeight:500,fontSize:14,marginBottom:8}}
                                                                >
                                                                    {/* activity question */}
                                                                </div>
                                                                <div className='activity-answer-review' style={{fontSize:14,color:colorTextDesc,paddingLeft:15}}>
                                                                    {/* activity answer */}
                                                                    <Image className='image-review' preview={false} width={475} height={300} fallback={defaultImage} src={itemAns.answer_text} style={{borderRadius:8,objectFit:"contain"}} />
                                                                </div>
                                                                <div className='previous-wrapper' style={{display:"flex",justifyContent:"flex-end",marginBottom:0,marginTop:11,width:475}}>
                                                                    <div className='previous-answer' style={{
                                                                            display:beforeCurrReview.length > 0 ? 'block' : 'none'
                                                                        }}
                                                                    >
                                                                        <Popover content={renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])} trigger="click" align={{ offset: [-40, -15] }} placement='topLeft' onOpenChange={(e) => handleOpenChangePopover(e, itemAns.incrementNumber)} onClick={() => zoomImagePopoverFunc()}>
                                                                            <div style={{display:'flex',alignItems:'center'}}>
                                                                                <div style={{marginRight:6}}>
                                                                                    <PreviousPopoverReview fill={stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle} />
                                                                                </div>
                                                                                <div style={{fontSize:14,fontWeight:500,color:stateOpenPopover[itemAns.incrementNumber] === true ? ColorPrimary : colorTextTitle}}>
                                                                                    {
                                                                                        stateOpenPopover[itemAns.incrementNumber] === true ? 
                                                                                        t('feature.feature_reviews.popup_review.close_previous_answer')
                                                                                        : 
                                                                                        t('feature.feature_reviews.popup_review.see_previous_answer')
                                                                                    }
                                                                                </div>
                                                                            </div>
                                                                        </Popover>
                                                                    </div>
                                                                </div>
                                                            </Form.Item>
                                                        }
                                                </div>
                                            ))
                                        )
                                    }
                                    <Divider style={{display: itemStage.answers.length > 1 ? "block" : "none"}} />
                                    <div className='action-feedback' style={{
                                        display:"flex",
                                        justifyContent:"space-between",
                                        marginBottom:12,
                                        marginTop:itemStage.answers.length > 1 ? 20 : beforeCurrReview.length > 0 ? -10 : 0 // margin for stage answer only 1 and more than 1
                                    }}>
                                        <div className='radio-feedback'>
                                            <Form.Item
                                                name={`feedback-status-${itemStage.answer_id}-${index}`}
                                                style={{margin:0}}
                                                rules={[
                                                    {
                                                    required: true,
                                                    message: '',
                                                    },
                                                ]}
                                            >
                                                    <Radio.Group onChange={onChange} value={value} name={`feedback-status-${itemStage.answer_id}-${index}`}>
                                                    <Radio rb='radio-button-accepted-review' data-index={index} value={100}><span style={styles.fontweight500} className='radio-value-form'>{t('feature.feature_reviews.popup_review.accept')}</span></Radio>
                                                    <Radio rb='radio-button-reject-review' data-index={index} value={0}><span style={styles.fontweight500} className='radio-value-form'>{t('feature.feature_reviews.popup_review.reject')}</span></Radio>
                                                </Radio.Group>
                                            </Form.Item>
                                        </div>
                                    </div>
                                    <div>
                                        <Form.Item
                                            className='textarea-review'
                                            name={`feedback-comment-${itemStage.answer_id}-${index}`}
                                            rules={[
                                                {
                                                required: stateRequirePerRowTextArea[index],
                                                message: '',
                                                },
                                            ]}
                                            style={{paddingLeft:0}}
                                        >
                                            <TextArea
                                                className={`textarea-answer-text ${stateMaxCount[index] === 1 ? 'red-count' : ''}`}
                                                ta='input-comment-review'
                                                data-index={index}
                                                maxLength={200}
                                                showCount={true}
                                                rows={3} 
                                                style={{
                                                    resize:'none'
                                                }}
                                                placeholder={statePlaceholderPerRow[index]}
                                                onChange={(e) => handleExceedCount(e, index)}
                                            />
                                        </Form.Item>
                                    </div>
                                </div>
                            })
                            :
                            <>
                            </>
                        }

                        <Divider />
                        <span style={{fontSize:14,fontWeight:500}}>{t('feature.feature_reviews.popup_review.overall_feedback')}</span>

                        <Form.Item
                            className='overall-feedback'
                            name={`overall-feedback-${moduleId}-${selectedUserId}`}
                            rules={[
                                {
                                required: true,
                                message: '',
                                },
                            ]}
                        >
                            <TextArea
                                className={`textarea-answer-overall ${stateMaxCountOverall === 1 ? 'red-count' : ''}`}
                                maxLength={200}
                                showCount={true}
                                rows={3} 
                                style={{
                                    resize:'none',
                                    marginTop:8
                                }}
                                placeholder={t('feature.feature_reviews.popup_review.overall_feedback_mandatory')}
                                onChange={(e) => handleOverallOnChange(e)}
                            />
                        </Form.Item>
                        <Form.Item
                            wrapperCol={{
                                offset: 8,
                                span: 16,
                            }}
                            style={{textAlign:"right",margin:0}}
                        >
                            <Button
                                className='btn-submit-review'
                                name='btn-submit-review'
                                htmlType="submit"
                                style={{
                                    background:ColorPrimary,
                                    color:backgroundCard,
                                    borderColor:ColorPrimary,
                                    borderRadius:"6px",
                                    fontSize:"12px",
                                    height:"29px",
                                    width:110,
                                    fontWeight:"500",
                                    lineHeight:"normal"
                                }}
                            >
                                {t('feature.feature_reviews.popup_review.submit')}
                            </Button>
                        </Form.Item>
                    </div>
                </Form>
            </Modal>

            <Modal 
                className='modal-preview-review'
                open={openModalPreview}
                maskClosable={false}
                closeIcon={
                    <div style={{padding:'5px 9px', background:backgroundCard, borderRadius:'50%', border:'none'}}
                        id="btn-modal-close-preview-review"
                    >
                        <CloseOutlined style={{color:colorTextDesc, fontSize:'14px'}}/>
                    </div>
                }
                width={770}
                onCancel={() => {
                    setOpenModalPreview(!openModalPreview)
                    setTimeout(() => document.getElementsByClassName('content-preview-review')[0].scrollTo(0, 0), 100);
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={{borderRadius:"24px"}}
            >
                <div className='header-preview-review' style={{borderTopLeftRadius:16,borderTopRightRadius:16,padding:"22px 20px 20px 20px",background:ColorSecondary}}>
                    <div className='title-preview-review' style={{fontSize:16,fontWeight:500,color:ColorPrimary,marginBottom:10}}>
                        {selectedModuleTitle}
                    </div>
                    <div className='submission-info-preview-review' style={{display:"flex",justifyContent:"flex-start",fontSize:14}}>
                        <div style={{marginRight:84}}>
                            <div style={styles.fontweight500}>
                                {selectedUserFullName}
                            </div>
                            <div style={styles.textColorGrey}>
                                {selectedUserName}
                            </div>
                        </div>
                        <div>
                            <div>
                                <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submission')}</span> <span style={styles.fontweight500}>#{selectedUserLastSubmission}</span>
                            </div>
                            <div>
                                <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submitted_on')}</span> <span style={styles.fontweight500}>{selectedSubmitDate}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div 
                    className='body-preview-review'
                    style={{padding:"32px 0 32px 20px"}}
                >
                    <div className='padding-right content-preview-review' style={{paddingRight:20,overflowY:"auto",overflowX:"hidden",height:"auto",maxHeight:"calc(100vh - 251px)"}}>
                        <div className='head-badge' style={{background:statusCurrModal === 100 ? headBadge100 : headBadgeNot100,display:"flex",alignItems:"center",padding:"12px",borderRadius:8,marginBottom:20}}>
                            <div style={{marginRight:10}}>
                                <Image preview={false} width={37} height={37} src={statusCurrModal === 100 ? ic_accepted_review:ic_declined_review} alt='icon grade head' />
                            </div>
                            <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",lineHeight:"normal"}}>
                                <div style={{fontSize:14,fontWeight:500,marginBottom:4,color:statusCurrModal === 100 ? ColorTertiari : colorAlertRedDark}}>
                                    {
                                        statusCurrModal === 100 ? t('feature.feature_reviews.anchor.approved') : t('feature.feature_reviews.anchor.declined')
                                    }
                                </div>
                                <div style={{fontSize:14,color:colorTextDesc}}>
                                    {t('feature.feature_reviews.popup_result_review.accepted')}: {countAccepted}&nbsp;&nbsp;&nbsp;&nbsp;{t('feature.feature_reviews.popup_result_review.rejected')}: {countRejected}
                                </div>
                            </div>
                        </div>
                        <div className='overall-feedback-preview' style={{border:"1px solid "+colorBorderInputForm,borderRadius:8,padding:"12px",marginBottom:24}}>
                            <div style={{fontSize:14,fontWeight:500}}>
                                {t('feature.feature_reviews.popup_review.overall_feedback')}
                            </div>
                            <div style={styles.textColorGrey}>
                                {
                                    currReview.length > 0 ?
                                    <>"{currReview[0].all_feedback}"</>
                                    :
                                    <>-</>
                                }
                            </div>
                        </div>
                        {
                            currReview && currReview.length > 0 ?
                            currReview.map((itemStage, index) => {
                                if(itemStage.activity_type === 2 || itemStage.activity_type === 6) {
                                    return <div key={index} style={{paddingTop:24}} className={`list-item-activity ${index === 0 ? 'first-child' : ''}`}>
                                        <div
                                            dangerouslySetInnerHTML={{__html: itemStage.question_text}}
                                            className='activity-question-preview-review'
                                            style={{fontWeight:500,fontSize:14,marginBottom:8}}
                                        >
                                            
                                        </div>
                                        <div
                                            className='activity-answer-preview-review'
                                            dangerouslySetInnerHTML={{
                                                __html: itemStage.answer_type === 6 ? convertLink6(itemStage.answer_text, "file_name") : convertLink(convertEnter(itemStage.answer_text))
                                            }}
                                            style={{fontSize:14,color:colorTextDesc,marginBottom:24,paddingLeft:15}}
                                        >
                                            
                                        </div>
                                        <div style={{
                                            display:
                                                itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                "flex" : "none",
                                            alignItems:"center",
                                            paddingLeft:15,
                                            marginBottom:11
                                        }}>
                                            <div style={{fontSize:14,fontWeight:500,lineHeight:"normal",color:colorTextTitle}}>
                                                Comment:
                                            </div>
                                        </div>
                                        <div style={{
                                            display:
                                                itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                "flex" : "none",
                                            alignItems:"center"
                                        }}>
                                            <div style={{marginRight:6,visibility:'hidden'}}>
                                                <Image preview={false} width={12} height={12} src={ic_accepted_review} alt='icon grade' />
                                            </div>
                                            <div style={{fontSize:14,color:colorTextDesc}}>
                                                {
                                                    itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                    <>"{itemStage.notes}"</>
                                                    :
                                                    <></>
                                                }
                                            </div>
                                        </div>
                                        <div className='icon-status-grade' style={{position:"absolute",right:0,top:0}}>
                                            <Image preview={false} width={68} height={68} src={itemStage.review_status === 1 ? ic_accepted_item_review : ic_rejected_item_review} alt='icon grade item' />
                                        </div>
                                    </div>
                                } else {
                                    return <div key={index} style={{paddingTop:24}} className={`list-item-activity ${index === 0 ? 'first-child' : ''}`}>
                                        <div
                                            dangerouslySetInnerHTML={{__html: itemStage.question_text}}
                                            className='activity-question-preview-review'
                                            style={{fontWeight:500,fontSize:14,marginBottom:8}}
                                        >
                                            
                                        </div>
                                        <div className='activity-answer-preview-review preview-answer-image'
                                            style={{
                                                fontSize:14,
                                                color:colorTextDesc,
                                                marginBottom:
                                                    itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                    24 : 0,
                                                paddingLeft:15
                                            }}>
                                            <Image className='image-preview-review' preview={false} width={475} height={300} fallback={defaultImage} src={itemStage.answer_text} style={{borderRadius:8,objectFit:"contain"}} />
                                        </div>
                                        <div style={{
                                            display:
                                                itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                "flex" : "none",
                                            alignItems:"center",
                                            paddingLeft:15,
                                            marginBottom:11
                                        }}>
                                            <div style={{fontSize:14,fontWeight:500,lineHeight:"normal",color:colorTextTitle}}>
                                                Comment:
                                            </div>
                                        </div>
                                        <div style={{
                                            display:
                                                itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                "flex" : "none",
                                            alignItems:"center"
                                        }}>
                                            <div style={{marginRight:6,visibility:'hidden'}}>
                                                <Image preview={false} width={12} height={12} src={ic_accepted_review} alt='icon grade' />
                                            </div>
                                            <div style={{fontSize:14,color:colorTextDesc}}>
                                                {
                                                    itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                    <>"{itemStage.notes}"</>
                                                    :
                                                    <></>
                                                }
                                            </div>
                                        </div>
                                        <div className='icon-status-grade' style={{position:"absolute",right:0,top:0}}>
                                            <Image preview={false} width={68} height={68} src={itemStage.review_status === 1 ? ic_accepted_item_review : ic_rejected_item_review} alt='icon grade item' />
                                        </div>
                                    </div>
                                }
                            })
                            :
                            <>
                            </>
                        }
                    </div>

                </div>
            </Modal>

            <ModalIncompleteReview openModalIncomplete={openModalIncomplete} setOpenModalIncomplete={setOpenModalIncomplete} />

            <ModalCloseFormReview 
                openModalQuit={openModalQuit}
                setOpenModalQuit={setOpenModalQuit}
                setOpenModal={setOpenModal}
            />

            <ModalConfirmSubmitReview 
                openModalSubmit={openModalSubmit}
                setOpenModalSubmit={setOpenModalSubmit}
                submissionStat={submissionStat}
                submitReview={submitReview}
                objSubmitted={objSubmitted}
            />
        </>
    )
}

export default ListUserReviewed