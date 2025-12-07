import React, { useState, useEffect } from 'react'
import { Row, Col, Button, Image, Card, Radio, Modal, Form, Input, Popover, Divider, Collapse } from 'antd'
import { LoadingOutlined, CloseOutlined, ArrowLeftOutlined , DownOutlined, UpOutlined } from "@ant-design/icons";
import { Outlet, useOutletContext, useLocation } from "react-router-dom";

import { Loader } from "../../../../../../components/Loader";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import { colorBorderInputForm, ColorSecondary, headBadgeNot100, headBadge100, backgroundCard, ColorPrimary, ColorTertiari, colorTextTitle, colorAlertRedDark, textTitleMyLearningJourney, colorTextDesc, colorTransparentBackgroundGrey, colorTextTitleMobile, colorButtonLogOut} from '../../../../../../config/constant/color/index'

import {
    setDataForm,
    getDataForm,
    clearDataForm
} from "../../../../../../utils";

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

const ListUserReviewed = ({ isMobileVersion }) => {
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
    // let objCombineForLocalStorage = {}
    const [compForm] = Form.useForm();

    const isScallingVersion =
    (window?.innerWidth <= 991 && window.innerWidth >= 768) ||
    window?.innerWidth === 581;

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
    const [ objSubmitted, setObjSubmitted ] = useState()
    const [ openModalPreview, setOpenModalPreview ] = useState(false)
    const [ statusCurrModal, setStatusCurrModal ] = useState()
    const [ countAccepted, setCountAccepted ] = useState(0)
    const [ countRejected, setCountRejected ] = useState(0)
    const [ stateMaxCountOverall, setStateMaxCountOverall ] = useState()
    const [ filterReview, setFilterReview ] = useState("need_review")
    const [ selectedUserId, setSelectedUserId ] = useState()
    const [ isScroll, setIsScroll ] = useState(false)
    const [ totalAcceptSummary, setTotalAcceptSummary ] = useState(0)
    const [ totalDeclineSummary, setTotalDeclineSummary ] = useState(0)
    const [ objCombineForLocalStorage, setObjCombineForLocalStorage ] = useState({})
    const [ moduleIdOpened, setModuleIdOpened ] = useState(0);
    const [openModalZoomImage, setOpenModalZoomImage] = useState(false);
    const [imageUrlZoom, setImageUrlZoom] = useState("");
  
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
        setEmptyState,
        fetchAlreadyModuleReview,
        overallFeedback,
        setStatusDecision
     } = useActions(setOpenModalSubmit, setOpenModal, setFilterReview, mainState, setObjCombineForLocalStorage, setModuleIdOpened, compForm, clearDataForm, selectedUserId, selectedUserLastSubmission, moduleIdOpened, isMobileVersion);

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
        if(status === null) {
          return <span style={styles.needReviewSpan}>{t('feature.feature_reviews.anchor.need_review')}</span>
        }
        if(status === 1) {
          return <span style={
                      isMobileVersion
                        ? styles.approvedSpanMobile
                        : styles.notNeedReviewSpan
                    }>{t('feature.feature_reviews.anchor.approved')}</span>
        }
        if(status === 0) {
          return <span style={
            isMobileVersion
              ? styles.notNeedReviewSpanMobile
              : styles.notNeedReviewSpan
          }>{t('feature.feature_reviews.anchor.declined')}</span>
        }
    }

    const listUserClicked = (status, user_id, data_user, e) => {
      // console.log('item', e);
        if(status !== undefined && status !== ""){
            
            if(status === null){
                fetchCurrentModuleReview(user_id)
            } else {
                fetchAlreadyModuleReview(user_id)
            }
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

            setModuleIdOpened(moduleId)

            // console.log('document', document.querySelectorAll('.card-module-review'));

            if (isMobileVersion) {
              setSelectedModuleTitle(e?.view?.history?.state?.usr?.moduleName);
            } else {
              document.querySelectorAll('.card-module-review').forEach((e, idx) => {if(e.classList.contains('active')) {
                const childElement = e.querySelector('.card-title-module-review');
                setSelectedModuleTitle(childElement.innerHTML);
            }})
            }

            
        }
    }

    const countAcceptReject = () => {
        var countAcceptedVar = 0;
        var countRejectedVar = 0
        for(var i=0;i<currReview.length;i++){
            if(currReview[i].review_status === 1) countAcceptedVar++
            if(currReview[i].review_status === 0) countRejectedVar++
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
        if(e.target.value === 1) arr[parseInt(radioArrName[3])] = t('feature.feature_reviews.popup_review.give_reason_optional')
        if(e.target.value === 0) arr[parseInt(radioArrName[3])] = t('feature.feature_reviews.popup_review.give_reason_mandatory')
        setStatePlaceholderPerRow([...arr])
    };

    const onFinish = (values) => {
        // console.log('Success:', values);

        const output = {
            feedback: "",
            user_id: null,
            cmid: null,
            review: []
        };

        const reviewMap = {};

        // Proses semua key pada values
        for (const key in values) {
            const value = values[key];

            // Overall Feedback
            if (key.startsWith("overall-feedback-")) {
                const match = key.match(/^overall-feedback-(\d+)-(\d+)$/);
                if (match) {
                output.cmid = parseInt(match[1]);
                output.user_id = parseInt(match[2]);
                output.feedback = value !== undefined && value !== null ? value : " ";
                }
            }

            // Feedback Status
            else if (key.startsWith("feedback-status-")) {
                const match = key.match(/^feedback-status-(\d+)-(\d+)$/);
                if (match) {
                const review_id = parseInt(match[1]);
                if (!reviewMap[review_id]) reviewMap[review_id] = {};
                reviewMap[review_id].review_id = review_id;
                reviewMap[review_id].status = value;
                }
            }

            // Feedback Comment
            else if (key.startsWith("feedback-comment-")) {
                const match = key.match(/^feedback-comment-(\d+)-(\d+)$/);
                if (match) {
                const review_id = parseInt(match[1]);
                if (!reviewMap[review_id]) reviewMap[review_id] = {};
                reviewMap[review_id].review_id = review_id;
                reviewMap[review_id].notes = value !== undefined && value !== null ? value : "";
                }
            }
        }

        // Konversi object reviewMap ke array
        output.review = Object.values(reviewMap);

        // console.log(output);
        setObjSubmitted(output)

        setOpenModalSubmit(true)

        const arrAcc = []
        const arrDec = []
        
        for(var i=0;i<output.review.length;i++){
            if(output.review[i].status === 1) arrAcc.push(output.review[i].review_id)
            if(output.review[i].status === 0) arrDec.push(output.review[i].review_id)
        }

        setTotalAcceptSummary(arrAcc.length)
        setTotalDeclineSummary(arrDec.length)
        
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

                    if(objData[key] === 1) {
                        // get row index on split 3 (feedback-status-id-index)
                        arrStateRequireTextArea[parseInt(arrObjKey[3])] = false;
                        setStateRequirePerRowTextArea([...arrStateRequireTextArea])
                    } else {
                        arrStateRequireTextArea[parseInt(arrObjKey[3])] = true;
                        setStateRequirePerRowTextArea([...arrStateRequireTextArea])
                    }
                }
            }

            let objChange = Object.assign(objCombineForLocalStorage, values) // assign allkey and values to new obj variable
            // console.log(objChange)
            const userIdUser = selectedUserId;
            const submissionCountUser = selectedUserLastSubmission;

            // if(objKey.indexOf('feedback-status') > -1) setDataForm("form_"+usernameUser+"-"+submissionCountUser, JSON.stringify(objCombineForLocalStorage)) // setDataForm to localStorage only when radio change

            setDataForm("form_"+userIdUser+"-"+submissionCountUser+"-"+moduleIdOpened, JSON.stringify(objCombineForLocalStorage))
            setObjCombineForLocalStorage(objChange)
        }
    }

    const onFieldsChange = (values, e) => {
        const typeField = values[0].name[0]
        if(typeField.indexOf('feedback-status') > -1){
            const arrTypeFields = typeField.split('-')
            const valueVal = values[0].value;
            const arrStateRequireTextArea = [...stateRequirePerRowTextArea]

            if(valueVal === 1){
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
                return <div style={isMobileVersion ? styles.linkTypePopoverMobile : styles.linkTypePopover} dangerouslySetInnerHTML={{
                    __html: item.answer_type === 6 ? convertLink6(item.answer_text, "file_answer") : convertLink(convertEnter(item.answer_text))
                }}></div>
            }
            if(item.answer_type === 2){
                if(item.answer_text === '-'){
                  return <div style={isMobileVersion ? styles.linkTypePopoverMobile : styles.linkTypePopover} dangerouslySetInnerHTML={{
                    __html: item.answer_type === 6 ? convertLink6(item.answer_text, "file_answer") : convertLink(convertEnter(item.answer_text))
                }}></div>
                } else {
                  return <Image preview={false} width={isMobileVersion ? "100%" : 461} height={isMobileVersion ? "100%" : 290} fallback={defaultImage} src={item.answer_text} style={styles.imagePopover} />
                }
            }
        } else {
            return <></>
        }
    }

    const zoomImageFunc = () => {
      console.log('masuk zoomImageFunc');
            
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
      console.log('masuk zoomImagePopoverFunc');
        let popover = document.querySelector(".main-body");
    
        popover.onmousemove = function(e) {
            e.target.style.setProperty('--x',(100*e.offsetX/e.target.offsetWidth)+'%');
            e.target.style.setProperty('--y',(100*e.offsetY/e.target.offsetHeight)+'%'); 
        }
    }

    const zoomImageFuncPreview = () => {
      console.log('masuk zoomImageFuncPreview');
            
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

    const checkDefaultValueTextComment = (textAreaNameForm) => {
        const nameKey = "form_"+selectedUserId+"-"+selectedUserLastSubmission+"-"+moduleIdOpened
        const dataLocalStorage = JSON.parse(getDataForm(nameKey));
        
        // if localStorage not undefined
        if(dataLocalStorage !== null && dataLocalStorage !== undefined){
            const valueLocalStorage = dataLocalStorage[textAreaNameForm]
            return valueLocalStorage;
        } else {
            return ""
        }
    }

    const checkDefaultValueRadioForm = (radioNameForm) => {
        const nameKey = "form_"+selectedUserId+"-"+selectedUserLastSubmission+"-"+moduleIdOpened
        const dataLocalStorage = JSON.parse(getDataForm(nameKey));
        
        // if localStorage not undefined
        if(dataLocalStorage !== null && dataLocalStorage !== undefined){
            const valueLocalStorage = dataLocalStorage[radioNameForm]
            return valueLocalStorage;
        } else {
            return ""
        }
    }

    const checkDefaultValueTextOverall = (overallNameForm) => {
        const nameKey = "form_"+selectedUserId+"-"+selectedUserLastSubmission+"-"+moduleIdOpened
        const dataLocalStorage = JSON.parse(getDataForm(nameKey));
        
        // if localStorage not undefined
        if(dataLocalStorage !== null && dataLocalStorage !== undefined){
            const valueLocalStorage = dataLocalStorage[overallNameForm];
            return valueLocalStorage;
        } else {
            return ""
        }
    }

    const checkInitialValuesForm = () => {
        const nameKey = "form_"+selectedUserId+"-"+selectedUserLastSubmission+"-"+moduleIdOpened
        const dataLocalStorage = JSON.parse(getDataForm(nameKey));

        // if localStorage not undefined
        if(dataLocalStorage !== null && dataLocalStorage !== undefined){
            compForm.setFieldsValue(dataLocalStorage)
            // return dataLocalStorage;
        }
    }

    useEffect(() => {
      if (!isMobileVersion) {
        if(openModal === true && loadingCurrReview === false) zoomImageFunc()
        if(openModalPreview === true && loadingCurrReview === false) zoomImageFuncPreview()
      }
    },[loadingCurrReview])

    useEffect(() => {
        if(loadingCurrReview === false && openModalPreview === true) countAcceptReject()
    },[loadingCurrReview])

    useEffect(() => {
        if (filterReview === "approved" && countApproved === 0) {
      setEmptyState(
        t("feature.feature_reviews.empty_state.no_submissions_approved"),
      );
    } else if (filterReview === "decline" && countDecline === 0) {
      setEmptyState(
        t("feature.feature_reviews.empty_state.no_submissions_declined"),
      );
    } else if (filterReview === "need_review" && countNeedReview === 0) {
      setEmptyState(
        t("feature.feature_reviews.empty_state.no_submissions_need_review"),
      );
    } else if (
      filterReview === "all" &&
      countNeedReview === 0 &&
      countApproved === 0 &&
      countDecline === 0
    ) {
      setEmptyState(
        t("feature.feature_reviews.empty_state.no_submissions_all"),
      );
    } else {
      setEmptyState("");
    }

        var div = document.getElementById('row-list-user');

        var hasVerticalScrollbar = div.scrollHeight > div.clientHeight;

        if(hasVerticalScrollbar){
            setIsScroll(true);
        } else {
            setIsScroll(false);
        }
    },[filterReview, countDecline, countNeedReview, countApproved])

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

    useEffect(() => {
        if(openModal === true){
            checkInitialValuesForm()
        } else {
            compForm.resetFields() // Reset ke initialValues
        }
    },[openModal])

    return(
        <>
            {isMobileVersion && (
                <div
                  className="filter-review-list-user-wrapper"
                  style={{
                    marginBottom: 0,
                    backgroundColor: backgroundCard,
                    boxShadow: "0px 1px 4px #0000001A",
                    position: "relative",
                    zIndex: 1
                  }}
                >
                  <div style={{ fontWeight: "500", lineHeight: "normal" }}>
                    <Radio.Group
                      className="radio-button-review mobile"
                      value={filterReview}
                      defaultValue="need_review"
                      buttonStyle="outline"
                      size="middle"
                      onChange={(e) => {
                        filterCategory(e.target.value);
                      }}
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        flexWrap: "nowrap",
                        overflowX: "auto",
                        overflowY: "hidden",
                        width: "100%",
                        justifyContent: "space-between",
                      }}
                    >
                      {radioData.map((item, index) => (
                        <Radio.Button
                          key={item.key}
                          value={item.value}
                          style={{
                            textAlign: "center",
                            color: colorTextTitleMobile,
                            border: "none",
                            background: "transparent",
                            padding: "0",
                            borderRadius: "0",
                          }}
                        >
                          <span id={item.id}>{item.text}</span>
                        </Radio.Button>
                      ))}
                    </Radio.Group>
                  </div>
                </div>
              )}
            <Card className={`card-list-user-reviewed ${isMobileVersion ? 'mobile' : ''}`} bodyStyle={isMobileVersion
                ? {
                    padding: "0px",
                    background: emptyState ? "none" : backgroundCard,
                    boxShadow: emptyState ? "none" : "0px 2px 4px #0000000F",
                    borderRadius: "6px",
                    // display: emptyState ? "none" : "block",
                  }
                : styles.bodyStyle} style={isMobileVersion ? styles.cardStyleMobile : styles.cardStyle}>
                {!isMobileVersion && (<Row className='filter-review-list-user-wrapper' style={{display:"flex",flexDirection:"column",alignItems:"flex-end",marginBottom:24,paddingRight:isScroll === true ? 25 : 20}}>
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
                </Row>)}
                <Row className='list-user-wrapper' id='row-list-user' style={isMobileVersion
              ? styles.listUserWrapperMobile
              : styles.listUserWrapper}>
                    {
                        loadingLUReview ? <Loader /> :
                        listUserReviewData && listUserReviewData.length > 0 ?
                        listUserReviewData.map((item, index) => (
                            <div name={item.status === 1 ? 'btn-approved-team-review' : item.status === 0 ? 'btn-declined-team-review' : item.status === undefined ? '' : 'btn-need-review-review'} className={`list-user ${item.status !== undefined && item.status !== "" ? '' : 'not_submited' }`} key={index} onClick={(e) => listUserClicked(item.status, item.user_id, item, e)} style={{borderBlockStart:`1px solid ${colorTransparentBackgroundGrey}`,padding:`${index === 0 ? listUserReviewData.length === 1
                        ? "0 0 0 0" : '0 0 18px 0' : index === (listUserReviewData.length - 1) ? '18px 0 0 0' : '18px 0'}`,display:"flex",flexDirection:"row",alignItems:"center",width:"100%", position: isMobileVersion && "relative",}}>
                                {isMobileVersion ? (
                                    <div
                                      style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "100%",
                                        justifyContent: "space-between",
                                        flexWrap: "nowrap",
                                      }}
                                    >
                                      <div
                                        className="user-identity"
                                        style={
                                          isMobileVersion
                                            ? styles.userIdentityMobile
                                            : styles.userIdentity
                                        }
                                      >
                                        <div
                                          style={
                                            isMobileVersion
                                              ? styles.userFullnameMobile
                                              : styles.userFullname
                                          }
                                          className="fullname break-dots-first-line"
                                        >
                                          {item.fullname}
                                          {/* Wahyu Candra Indhiarta Wahyu Candra Indhiarta Wahyu
                                          Candra Indhiarta */}
                                        </div>
                                        {!isMobileVersion && (
                                          <div style={styles.textColorGrey}>{item.username}</div>
                                        )}
                                      </div>
                  
                                      <div
                                        className="user-role"
                                        style={
                                          isMobileVersion
                                            ? styles.userSubmissionMobile
                                            : styles.userSubmission
                                        }
                                      >
                                        <span
                                          style={
                                            isMobileVersion
                                              ? styles.textColorGreyMobile
                                              : styles.textColorGrey
                                          }
                                        >
                                          {item?.role || "-"}
                                        </span>
                                      </div>
                                      <div
                                        className="user-submission"
                                        style={
                                          isMobileVersion
                                            ? styles.userSubmissionMobile
                                            : styles.userSubmission
                                        }
                                      >
                                        <div>
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.textColorGreyMobile
                                                : styles.textColorGrey
                                            }
                                          >
                                            {t("feature.feature_reviews.anchor.submission")}
                                          </span>{" "}
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.fontweight500Mobile
                                                : styles.fontweight500
                                            }
                                          >
                                            {item.last_submission !== undefined &&
                                            item.last_submission !== null ? (
                                              <>#{item.last_submission}</>
                                            ) : (
                                              <>-</>
                                            )}
                                          </span>
                                          <span style={{ margin: "0 4px" }}>•</span>
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.textColorGreyMobile
                                                : styles.textColorGrey
                                            }
                                          >
                                            {t("feature.feature_reviews.anchor.submitted_on")}
                                          </span>{" "}
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.fontweight500Mobile
                                                : styles.fontweight500
                                            }
                                          >
                                            {item.submited !== undefined &&
                                            item.submited !== null ? (
                                              dateModuleConvert(item.submited)
                                            ) : (
                                              <>-</>
                                            )}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  ) : (
                                    <>
                                      <div
                                        className="user-identity"
                                        style={
                                          isMobileVersion
                                            ? styles.userIdentityMobile
                                            : styles.userIdentity
                                        }
                                      >
                                        <div
                                          style={
                                            isMobileVersion
                                              ? styles.userFullnameMobile
                                              : styles.userFullname
                                          }
                                          className="fullname"
                                        >
                                          {item.fullname}
                                        </div>
                                        {!isMobileVersion && (
                                          <div style={styles.textColorGrey}>{item.username}</div>
                                        )}
                                      </div>
                                      <div
                                        className="user-submission"
                                        style={
                                          isMobileVersion
                                            ? styles.userSubmissionMobile
                                            : styles.userSubmission
                                        }
                                      >
                                        <div>
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.textColorGreyMobile
                                                : styles.textColorGrey
                                            }
                                          >
                                            {t("feature.feature_reviews.anchor.submission")}
                                          </span>{" "}
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.fontweight500Mobile
                                                : styles.fontweight500
                                            }
                                          >
                                            {item.last_submission !== undefined &&
                                            item.last_submission !== null ? (
                                              <>#{item.last_submission}</>
                                            ) : (
                                              <>-</>
                                            )}
                                          </span>
                                        </div>
                                        <div>
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.textColorGreyMobile
                                                : styles.textColorGrey
                                            }
                                          >
                                            {t("feature.feature_reviews.anchor.submitted_on")}
                                          </span>{" "}
                                          <span
                                            style={
                                              isMobileVersion
                                                ? styles.fontweight500Mobile
                                                : styles.fontweight500
                                            }
                                          >
                                            {item.submited !== undefined &&
                                            item.submited !== null ? (
                                              dateModuleConvert(item.submited)
                                            ) : (
                                              <>-</>
                                            )}
                                          </span>
                                        </div>
                                      </div>
                                    </>
                                  )}
                                <div data-index={index} className='submission-status' style={isMobileVersion
                                    ? {
                                        borderRadius: 6,
                                        background:
                                          (item.status === 0 && "#FFF4EE") ||
                                          (item.status === 1 && "#E7FBEC") ||
                                          (item.status === null && "#FFF4EE"),
                                        position: "absolute",
                                        top: "17px",
                                        right: "0px",
                                        padding: "4px 6px",
                                      }
                                    : styles.width20}>
                                    <div style={styles.statusReview}>
                                        {statusReview(item.status)}
                                    </div>
                                </div>
                            </div>
                        ))
                        :
                        (
                        !isMobileVersion && (
                          <div style={styles.emptyStateWrapper}>{emptyState}</div>
                        ))
                    }
                </Row>
            </Card>

            {isMobileVersion && (
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: colorTextDesc,
                    lineHeight: "normal",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    transform: "translate(-50%, -50%)",
                    top: "50%",
                    left: "50%",
                    position: "fixed",
                    width: "100%",
                  }}
                >
                  {emptyState}
                </div>
              )}

            <Modal 
                className={`modal-form-review ${isMobileVersion ? "mobile" : ""}`}
                open={openModal}
                maskClosable={false}
                closeIcon={
                    isMobileVersion ? (
                      <div
                          className="btn-back-mobile"
                          style={{
                            textAlign: "left",
                          }}
                        >
                          <ArrowLeftOutlined
                            style={{
                              color: colorTextTitleMobile,
                              width: "15px",
                              height: "15px",
                            }}
                          />
                        </div>
                    ) : (<div style={{padding:'5px 9px', background:backgroundCard, borderRadius:'50%', border:'none'}}
                        id="btn-modal-close-form-review"
                    >
                        <CloseOutlined style={{color:colorTextDesc, fontSize:'14px'}}/>
                    </div>)
                }
                // width={770}
                width={
                  isMobileVersion
                    ? isScallingVersion
                      ? `${585 * 0.9}px`
                      : "100%"
                    : "770px"
                }
                onCancel={() => {
                    // setOpenModal(!openModal)
                    setOpenModalQuit(true)
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={{
                    maxWidth: isMobileVersion && "585px",
                    borderRadius: isMobileVersion ? "0" : "24px",
                    // height: isMobileVersion ? "100%" : "auto",
                    margin: isMobileVersion && "0",
                    top: isMobileVersion && 0,
                    left: isMobileVersion && 0,
                    padding: isMobileVersion && 0,
                    // width: "100vw",
                    height: isMobileVersion ? "100vh" : "auto",
                  }}
            >
                <div className='header-review' style={{
                    borderTopLeftRadius: isMobileVersion ? 0 : 16,
                    borderTopRightRadius: isMobileVersion ? 0 : 16,
                    padding: isMobileVersion ? "0" : "22px 20px 20px 20px",
                    background: ColorSecondary,
                  }}>
                    {!isMobileVersion && <div className='title-review' style={{fontSize:16,fontWeight:500,color:ColorPrimary,marginBottom: isMobileVersion ? 0 : 10}}>
                        {selectedModuleTitle}
                    </div>}
                    <div className='submission-info-review' style={{display:"flex",justifyContent:"flex-start",fontSize:14, padding: isMobileVersion && "18px", flexDirection: isMobileVersion ? "column" : "row"}}>
                          {isMobileVersion && <div className='title-review' style={{fontSize:18, lineHeight:"21px", fontWeight:500,color:ColorPrimary,marginBottom: isMobileVersion ? 12 : 10, marginTop: isMobileVersion ? 34 : 0}}>
                            {selectedModuleTitle}
                        </div>}
                        <div style={{marginRight: isMobileVersion ? "0px" : "84px", marginBottom: isMobileVersion ? "12px" : "0px"}}>
                            <div style={isMobileVersion ? styles.userFullNameMobile : styles.fontweight500} className='fullname-review'>
                                {selectedUserFullName}
                            </div>
                            <div style={isMobileVersion ? styles.userNameMobile : styles.textColorGrey}>
                                {selectedUserName}
                            </div>
                        </div>
                        <div style={isMobileVersion ? styles.userSubmissionMobileHeader : styles.userSubmissionHeader}>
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
                    style={{padding:isMobileVersion ? 0 : "32px 0 32px 32px"}}
                    name="basic"
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                    onValuesChange={onValuesChange}
                    form={compForm}
                    // onFieldsChange={onFieldsChange}
                >
                    <div className='padding-right content-form-review' style={{paddingRight:isMobileVersion ? 0 : 32,overflowY:"auto",overflowX:"hidden",height:"auto",maxHeight: isMobileVersion ? "100%" : "calc(100vh - 251px)",}}>
                        {
                            currReview && currReview.length > 0 ?
                            currReview.map((itemStage, index) => {
                                return <div className='stage-group-wrapper' key={index} name={`stage-group-wrapper-${itemStage.review_id}-${itemStage.stage}`}>
                                    {
                                        // if answer more than 1 (different wrapper for PopOver)
                                        itemStage.answers.length > 1 ? (
                                            itemStage.answers.map((itemAns, indexAns) => (
                                                <div key={indexAns} style={{padding:isMobileVersion ? "0 18px" : "0", paddingTop:isMobileVersion && indexAns === 0 ? 18 : 0}}>
                                                    {/* if type is text or html */}
                                                    {itemAns.answer_type === 1 || itemAns.answer_type === 3 ?
                                                        <Form.Item
                                                            key={indexAns}
                                                            className='item-answer-review'
                                                            style={{ marginBottom: isMobileVersion ? 18 : 32 }}
                                                        >
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, color: isMobileVersion && colorTextTitleMobile, lineHeight: isMobileVersion && "20px"}}
                                                            >
                                                                {/* activity question */}
                                                            </div>
                                                            <div 
                                                                className='activity-answer-review'
                                                                dangerouslySetInnerHTML={{
                                                                    __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_answer") : convertLink(convertEnter(itemAns.answer_text))
                                                                }}
                                                                style={{fontSize:14,color:colorTextDesc,whiteSpace: 'pre-wrap', lineHeight: isMobileVersion && "20px"}}
                                                            >
                                                                {/* activity answer */}
                                                            </div>
                                                            {isMobileVersion && beforeCurrReview.length > 0 ? 
                                                            (
                                                              <Collapse items={[
                                                                  {
                                                                    key: '1',
                                                                    label: <span style={{color: ColorPrimary, fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8}}>
                                                                      <PreviousPopoverReview fill={ColorPrimary} />
                                                                      {t('feature.feature_reviews.popup_review.see_previous_answer')}
                                                                    </span>,
                                                                    children: <p style={{ color: "#646464", fontSize: 14, fontWeight: 400, lineHeight: "20px", marginBottom: "0px" }}>{renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])}</p>,
                                                                  }
                                                                ]}
                                                                // defaultActiveKey={['1']}
                                                                expandIconPosition="end"
                                                                expandIcon={({ isActive }) => isActive ? <UpOutlined style={{color: ColorPrimary}} /> : <DownOutlined style={{color: ColorPrimary}}/>}
                                                                accordion={true}
                                                                style={{background: '#F8F8F8', border: 'none', marginTop: 12, width: '100%', borderRadius: 8}}
                                                                className='review-collapse'
                                                              />
                                                            )
                                                            : (<div className='previous-wrapper' style={{display:beforeCurrReview.length > 0 ? "flex" : "none",justifyContent:"flex-end",marginBottom:0,marginTop:isMobileVersion ? 0 : 11}}>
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
                                                            </div>)}
                                                        </Form.Item>
                                                    :
                                                    // if type is image
                                                        <Form.Item
                                                            key={indexAns}
                                                            className='item-answer-review'
                                                            style={{ marginBottom: isMobileVersion ? 18 : 32 }}
                                                        >
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, color: isMobileVersion && colorTextTitleMobile, lineHeight: isMobileVersion && "20px"}}
                                                            >
                                                                {/* activity question */}
                                                            </div>
                                                            
                                                            {/* if type is image and answer_text === '-' (optional answer from module) */}
                                                            {
                                                              itemAns.answer_type === 2 && itemAns.answer_text === '-' ?
                                                                <div 
                                                                  className='activity-answer-review'
                                                                  dangerouslySetInnerHTML={{
                                                                      __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_answer") : convertLink(convertEnter(itemAns.answer_text))
                                                                  }}
                                                                  style={{fontSize:14,color:colorTextDesc,whiteSpace: 'pre-wrap', lineHeight: isMobileVersion && "20px"}}
                                                                >
                                                                    {/* activity answer */}
                                                                </div>
                                                              :
                                                                <div className='activity-answer-review' style={{fontSize:14,color:colorTextDesc,paddingLeft:isMobileVersion ? 0 : 15, lineHeight: isMobileVersion && "20px"}}>
                                                                    {/* activity answer */}
                                                                    <Image className='image-review test-2' preview={false} width={isMobileVersion ? "100%" : 475} height={isMobileVersion ? "100%" : 300} fallback={defaultImage} src={itemAns.answer_text} style={{borderRadius:8,objectFit:"contain", transition: isMobileVersion && "none", pointerEvents: isMobileVersion && "auto", userSelect: isMobileVersion && "none", marginBottom: isMobileVersion ? 18 : 0}} onClick={() => {
                                                                      if (isMobileVersion) {
                                                                        setOpenModalZoomImage(true);
                                                                        setImageUrlZoom(itemAns.answer_text);
                                                                      }
                                                                    }}/>
                                                                </div>
                                                            }

                                                            
                                                            
                                                            {isMobileVersion && beforeCurrReview.length > 0 ? 
                                                            (
                                                              <Collapse items={[
                                                                  {
                                                                    key: '1',
                                                                    label: <span style={{color: ColorPrimary, fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8}}>
                                                                      <PreviousPopoverReview fill={ColorPrimary} />
                                                                      {t('feature.feature_reviews.popup_review.see_previous_answer')}
                                                                    </span>,
                                                                    children: <p style={{ color: "#646464", fontSize: 14, fontWeight: 400, lineHeight: "20px", marginBottom: "0px" }}>{renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])}</p>,
                                                                  }
                                                                ]}
                                                                // defaultActiveKey={['1']}
                                                                expandIconPosition="end"
                                                                expandIcon={({ isActive }) => isActive ? <UpOutlined style={{color: ColorPrimary}} /> : <DownOutlined style={{color: ColorPrimary}}/>}
                                                                accordion={true}
                                                                style={{background: '#F8F8F8', border: 'none', marginTop: 12, width: '100%', borderRadius: 8}}
                                                                className='review-collapse'
                                                              />
                                                            ): (
                                                              <div className='previous-wrapper' style={{display:beforeCurrReview.length > 0 ? "flex" : "none",justifyContent:"flex-end",marginBottom:0,marginTop:isMobileVersion ? 0 : 11,width:475}}>
                                                                  <div className='previous-answer' style={{
                                                                          display:beforeCurrReview.length > 0 ? 'block' : 'none'
                                                                      }}
                                                                  >
                                                                      <Popover content={renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])} trigger="click" align={{ offset: [10, -15] }} placement='right' onOpenChange={(e) => handleOpenChangePopover(e, itemAns.incrementNumber)} onClick={() => zoomImagePopoverFunc()}>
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
                                                            )}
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
                                                                style={{ marginBottom: isMobileVersion ? 18 : 0 }}
                                                            >
                                                                <div
                                                                    dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                    className='activity-question-review'
                                                                    style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, color: isMobileVersion && colorTextTitleMobile, lineHeight: isMobileVersion && "20px"}}
                                                                >
                                                                    {/* activity question */}
                                                                </div>
                                                                <div 
                                                                    className='activity-answer-review'
                                                                    dangerouslySetInnerHTML={{
                                                                        __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_answer") : convertLink(convertEnter(itemAns.answer_text))
                                                                    }}
                                                                    style={{fontSize:14,color:colorTextDesc,whiteSpace: 'pre-wrap', lineHeight: isMobileVersion && "20px"}}
                                                                >
                                                                    {/* activity answer */}
                                                                </div>
                                                                {isMobileVersion && beforeCurrReview.length > 0 ? 
                                                            (
                                                              <Collapse items={[
                                                                  {
                                                                    key: '1',
                                                                    label: <span style={{color: ColorPrimary, fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8}}>
                                                                      <PreviousPopoverReview fill={ColorPrimary} />
                                                                      {t('feature.feature_reviews.popup_review.see_previous_answer')}
                                                                    </span>,
                                                                    children: <p style={{ color: "#646464", fontSize: 14, fontWeight: 400, lineHeight: "20px", marginBottom: "0px" }}>{renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])}</p>,
                                                                  }
                                                                ]}
                                                                // defaultActiveKey={['1']}
                                                                expandIconPosition="end"
                                                                expandIcon={({ isActive }) => isActive ? <UpOutlined style={{color: ColorPrimary}} /> : <DownOutlined style={{color: ColorPrimary}}/>}
                                                                accordion={true}
                                                                style={{background: '#F8F8F8', border: 'none', marginTop: 12, width: '100%', borderRadius: 8}}
                                                                className='review-collapse'
                                                              />
                                                            ): (
                                                                <div className='previous-wrapper' style={{display:beforeCurrReview.length > 0 ? "flex" : "none",justifyContent:"flex-end",marginBottom:0,marginTop:isMobileVersion ? 0 : 11}}>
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
                                                            )}
                                                            </Form.Item>
                                                        :
                                                        // if type is image
                                                            <Form.Item
                                                                key={indexAns}
                                                                className='item-answer-review'
                                                                style={{ marginBottom: isMobileVersion ? 18 : 0 }}
                                                            >
                                                                <div
                                                                    dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                    className='activity-question-review'
                                                                    style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, color: isMobileVersion && colorTextTitleMobile, lineHeight: isMobileVersion && "20px"}}
                                                                >
                                                                    {/* activity question */}
                                                                </div>
                                                                
                                                                {/* if type is image and answer_text === '-' (optional answer from module) */}
                                                                {
                                                                  itemAns.answer_type === 2 && itemAns.answer_text === '-' ?
                                                                    <div 
                                                                      className='activity-answer-review'
                                                                      dangerouslySetInnerHTML={{
                                                                          __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_answer") : convertLink(convertEnter(itemAns.answer_text))
                                                                      }}
                                                                      style={{fontSize:14,color:colorTextDesc,whiteSpace: 'pre-wrap', lineHeight: isMobileVersion && "20px"}}
                                                                    >
                                                                        {/* activity answer */}
                                                                    </div>
                                                                  :
                                                                    <div className='activity-answer-review' style={{fontSize:14,color:colorTextDesc,paddingLeft:isMobileVersion ? 0 : 15, lineHeight: isMobileVersion && "20px"}}>
                                                                        {/* activity answer */}
                                                                        <Image className='image-review test-2' preview={false} width={isMobileVersion ? "100%" : 475} height={isMobileVersion ? "100%" : 300} fallback={defaultImage} src={itemAns.answer_text} style={{borderRadius:8,objectFit:"contain", transition: isMobileVersion && "none", pointerEvents: isMobileVersion && "auto", userSelect: isMobileVersion && "none", marginBottom: isMobileVersion ? 18 : 0}} onClick={() => {
                                                                          if (isMobileVersion) {
                                                                            setOpenModalZoomImage(true);
                                                                            setImageUrlZoom(itemAns.answer_text);
                                                                          }
                                                                        }}/>
                                                                    </div>
                                                                }


                                                                {isMobileVersion && beforeCurrReview.length > 0 ? 
                                                            (
                                                              <Collapse items={[
                                                                  {
                                                                    key: '1',
                                                                    label: <span style={{color: ColorPrimary, fontSize: 14, fontWeight: 400, display: 'flex', alignItems: 'center', gap: 8}}>
                                                                      <PreviousPopoverReview fill={ColorPrimary} />
                                                                      {t('feature.feature_reviews.popup_review.see_previous_answer')}
                                                                    </span>,
                                                                    children: <p style={{ color: "#646464", fontSize: 14, fontWeight: 400, lineHeight: "20px", marginBottom: "0px" }}>{renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])}</p>,
                                                                  }
                                                                ]}
                                                                // defaultActiveKey={['1']}
                                                                expandIconPosition="end"
                                                                expandIcon={({ isActive }) => isActive ? <UpOutlined style={{color: ColorPrimary}} /> : <DownOutlined style={{color: ColorPrimary}}/>}
                                                                accordion={true}
                                                                style={{background: '#F8F8F8', border: 'none', marginTop: 12, width: '100%', borderRadius: 8}}
                                                                className='review-collapse'
                                                              />
                                                            ): (
                                                                <div className='previous-wrapper' style={{display:beforeCurrReview.length > 0 ? "flex" : "none",justifyContent:"flex-end",marginBottom:0,marginTop:isMobileVersion ? 0 : 11,width:475}}>
                                                                    <div className='previous-answer' style={{
                                                                            display:beforeCurrReview.length > 0 ? 'block' : 'none'
                                                                        }}
                                                                    >
                                                                        <Popover content={renderPopoverContent(beforeCurrReview.length > 0 ? beforeCurrReview[index].answers[indexAns] : beforeCurrReview[index])} trigger="click" align={{ offset: [10, -15] }} placement='right' onOpenChange={(e) => handleOpenChangePopover(e, itemAns.incrementNumber)} onClick={() => zoomImagePopoverFunc()}>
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
                                                            )}
                                                            </Form.Item>
                                                        }
                                                </div>
                                            ))
                                        )
                                    }
                                    <div style={{padding: isMobileVersion ? "0 18px" : "0"}}><Divider style={{display: itemStage.answers.length > 1 ? "block" : "none", marginTop: isMobileVersion && 0,marginBottom: isMobileVersion ? 0 : 20 }} /></div>
                                    <div className='action-feedback' style={{
                                        display:"flex",
                                        justifyContent:"space-between",
                                        marginBottom:12,
                                        padding: isMobileVersion ? "0 18px" : "0",
                                        marginTop:itemStage.answers.length > 1 ? 20 : beforeCurrReview.length > 0 ? isMobileVersion ? 20 : -10 : 0 // margin for stage answer only 1 and more than 1
                                    }}>
                                        <div className='radio-feedback'>
                                            <Form.Item
                                                name={`feedback-status-${itemStage.review_id}-${index}`}
                                                style={{margin:0}}
                                                rules={[
                                                    {
                                                    required: true,
                                                    message: '',
                                                    },
                                                ]}
                                            >
                                                    <Radio.Group onChange={onChange} value={value} name={`feedback-status-${itemStage.review_id}-${index}`}>
                                                        <Radio rb='radio-button-accepted-review' data-index={index} value={1}><span style={styles.fontweight500} className='radio-value-form'>{t('feature.feature_reviews.popup_review.accept')}</span></Radio>
                                                        <Radio rb='radio-button-reject-review' data-index={index} value={0}><span style={styles.fontweight500} className='radio-value-form'>{t('feature.feature_reviews.popup_review.reject')}</span></Radio>
                                                </Radio.Group>
                                            </Form.Item>
                                        </div>
                                    </div>
                                    <div>
                                        <Form.Item
                                            className='textarea-review'
                                            name={`feedback-comment-${itemStage.review_id}-${index}`}
                                            rules={[
                                                {
                                                required: stateRequirePerRowTextArea[index],
                                                message: '',
                                                },
                                            ]}
                                            style={{paddingLeft:0, padding: isMobileVersion ? "0 18px" : "0"}}
                                        >
                                            <TextArea
                                                className={`textarea-answer-text ${stateMaxCount[index] === 1 ? 'red-count' : ''}`}
                                                ta='input-comment-review'
                                                data-index={index}
                                                maxLength={200}
                                                showCount={true}
                                                rows={3} 
                                                style={{
                                                    resize:'none',
                                                    paddingBottom: isMobileVersion && 18
                                                }}
                                                placeholder={statePlaceholderPerRow[index]}
                                                onChange={(e) => handleExceedCount(e, index)}
                                            />
                                        </Form.Item>
                                    </div>
                                    {isMobileVersion && <Divider style={{display: itemStage.answers.length > 1 ? "block" : "none", marginBottom: index === currReview.length-1 ? 18 : 0}} />}
                                    {!isMobileVersion && <Divider style={{display: itemStage.answers.length > 1 && index < currReview.length-1 ? "block" : "none", margin: "32px 0"}} />}
                                </div>
                            })
                            :
                            <>
                            </>
                        }

                        {!isMobileVersion && <Divider />}
                        <span style={{fontSize:14,fontWeight:500, padding: isMobileVersion ? "0 18px" : "0"}}>{t('feature.feature_reviews.popup_review.overall_feedback')}</span>

                        <Form.Item
                            className='overall-feedback'
                            name={`overall-feedback-${moduleId}-${selectedUserId}`}
                            style={{ padding: isMobileVersion ? "0 18px" : "0" }}
                        >
                            <TextArea
                                className={`textarea-answer-overall ${stateMaxCountOverall === 1 ? 'red-count' : ''}`}
                                maxLength={200}
                                showCount={true}
                                rows={3} 
                                style={{
                                    resize:'none',
                                    marginTop:8,
                                    paddingBottom: isMobileVersion && 18
                                }}
                                placeholder={t('feature.feature_reviews.popup_review.overall_feedback_mandatory')}
                                onChange={(e) => handleOverallOnChange(e)}
                            />
                        </Form.Item>
                        <Form.Item
                            wrapperCol={{
                                offset: isMobileVersion ? 0 : 8,
                                span: isMobileVersion ? 24 : 16,
                            }}
                            style={{textAlign:"right",margin:0, padding: isMobileVersion ? "0 18px 18px 18px" : "0"}}
                        >
                            {isMobileVersion ?
                              <Row
                                  style={{
                                    justifyContent: "space-between",
                                    flexWrap: "nowrap",
                                    gap: "4%",
                                  }}
                                >
                                <Button
                                  key="no-modal"
                                  className="btn btn-sm btn-secondary"
                                  style={{
                                    width: "48%",
                                    borderRadius: "6px",
                                    border: "1px solid " + colorButtonLogOut,
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    height: "40px",
                                  }}
                                  name="btn-cancel-modal"
                                  onClick={() => {
                                    setOpenModalQuit(true);
                                    // setOpenModal(!openModal)
                                  }}
                                >
                                  {t('feature.feature_reviews.popup_review.cancel')}
                                </Button>
                                <Button
                                  className='btn-submit-review btn btn-sm btn-primary'
                                  name='btn-submit-review'
                                  htmlType="submit"
                                  style={{
                                    width: "48%",
                                    borderRadius: "6px",
                                    border: "1px solid " + colorButtonLogOut,
                                    fontSize: "14px",
                                    fontWeight: "500",
                                    height: "40px",
                                  }}
                                >
                                  {t('feature.feature_reviews.popup_review.next')}
                                </Button>
                              </Row>
                            : <Button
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
                            </Button>}
                        </Form.Item>
                    </div>
                </Form>
            </Modal>

            <Modal 
                className={`modal-preview-review ${isMobileVersion ? "mobile" : ""}`}
                open={openModalPreview}
                maskClosable={false}
                closeIcon={
                  isMobileVersion ? (
                      <div
                          className="btn-back-mobile"
                          style={{
                            textAlign: "left",
                            display: (statusCurrModal == 0 || statusCurrModal == 1) && "flex",
                            alignItems: (statusCurrModal == 0 || statusCurrModal == 1) && "center",
                            gap: (statusCurrModal == 0 || statusCurrModal == 1) && "0px",
                            marginLeft: (statusCurrModal == 0 || statusCurrModal == 1) && "8px",
                          }}
                        >
                          <ArrowLeftOutlined
                            style={{
                              color: colorTextTitleMobile,
                              width: "15px",
                              height: "15px",
                            }}
                          />
                          {(statusCurrModal == 0 || statusCurrModal == 1) && <span style={{fontSize: 16, color: colorTextTitleMobile, lineHeight: "19px", fontWeight: 500, marginLeft: "12px"}}>Reviewed</span>}
                        </div>
                    ) : (
                    <div style={{padding:'5px 9px', background:backgroundCard, borderRadius:'50%', border:'none'}}
                        id="btn-modal-close-preview-review"
                    >
                        <CloseOutlined style={{color:colorTextDesc, fontSize:'14px'}}/>
                    </div>
                    )
                }
                // width={770}
                width={
                  isMobileVersion
                    ? isScallingVersion
                      ? `${585 * 0.9}px`
                      : "100%"
                    : "770px"
                }
                onCancel={() => {
                    setOpenModalPreview(!openModalPreview)
                    setTimeout(() => document.getElementsByClassName('content-preview-review')[0].scrollTo(0, 0), 100);
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={{
                    maxWidth: isMobileVersion && "585px",
                    borderRadius: isMobileVersion ? "0" : "24px",
                    // height: isMobileVersion ? "100%" : "auto",
                    margin: isMobileVersion && "0",
                    top: isMobileVersion && 0,
                    left: isMobileVersion && 0,
                    padding: isMobileVersion && 0,
                    // width: "100vw",
                    height: isMobileVersion ? "100vh" : "auto",
                  }}
            >
                <div className='header-preview-review' style={{borderTopLeftRadius: isMobileVersion ? 0 : 16,borderTopRightRadius: isMobileVersion ? 0 : 16,padding: isMobileVersion ? "0" : "22px 20px 20px 20px",background:ColorSecondary}}>
                    {!isMobileVersion && <div className='title-preview-review' style={{fontSize:16,fontWeight:500,color:ColorPrimary,marginBottom:10}}>
                        {selectedModuleTitle}
                    </div>}
                    <div className='submission-info-preview-review' style={{display:"flex",justifyContent:"flex-start",fontSize:14, padding: isMobileVersion && "18px", flexDirection: isMobileVersion ? "column" : "row"}}>
                        {isMobileVersion && <div className='title-review' style={{fontSize:18, lineHeight:"21px", fontWeight:500,color:ColorPrimary,marginBottom: isMobileVersion ? 12 : 10, marginTop: isMobileVersion ? 34 : 0}}>
                              {selectedModuleTitle}
                          </div>}
                        <div style={{marginRight:isMobileVersion ? "0px" : "84px", marginBottom: isMobileVersion ? "12px" : "0px"}}>
                            <div style={isMobileVersion ? styles.userFullNameMobile : styles.fontweight500} className='fullname-review'>
                                {selectedUserFullName}
                            </div>
                            <div style={isMobileVersion ? styles.userNameMobile : styles.textColorGrey}>
                                {selectedUserName}
                            </div>
                        </div>
                        <div style={isMobileVersion ? styles.userSubmissionMobileHeader : styles.userSubmissionHeader}>
                            <div>
                                <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submission')}</span> <span style={styles.fontweight500}>#{selectedUserLastSubmission}</span>
                            </div>
                            <div>
                                <span style={styles.textColorGrey}>{t('feature.feature_reviews.anchor.submitted_on')}</span> <span style={styles.fontweight500}>{selectedSubmitDate}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {isMobileVersion && <div className='head-badge' style={{background:statusCurrModal === 1 ? headBadge100 : headBadgeNot100,display:"flex",alignItems:"center",padding:"12px 18px",borderRadius:8}}>
                    <div style={{marginRight:10}}>
                        <Image preview={false} width={37} height={37} src={statusCurrModal === 1 ? ic_accepted_review:ic_declined_review} alt='icon grade head' />
                    </div>
                    <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",lineHeight:"normal"}}>
                        <div style={{fontSize:14,fontWeight:500,marginBottom:4,color:statusCurrModal === 1 ? ColorTertiari : colorAlertRedDark}}>
                            {
                                statusCurrModal === 1 ? t('feature.feature_reviews.anchor.approved') : t('feature.feature_reviews.anchor.declined')
                            }
                        </div>
                        <div style={{fontSize:14,color:colorTextDesc}}>
                            {t('feature.feature_reviews.popup_result_review.accepted')}: {countAccepted}&nbsp;&nbsp;&nbsp;&nbsp;{t('feature.feature_reviews.popup_result_review.rejected')}: {countRejected}
                        </div>
                    </div>
                </div>}

                {isMobileVersion && <div className='overall-feedback-preview' style={{border:"none",borderRadius:8,padding:"12px 18px",marginBottom:6}}>
                    <div style={{fontSize:14,fontWeight:500}}>
                        {t('feature.feature_reviews.popup_review.overall_feedback')}
                    </div>
                    <div style={styles.textColorGrey}>
                        {
                            currReview.length > 0 ?
                            <>{overallFeedback}</>
                            :
                            <>-</>
                        }
                    </div>
                </div>}

                <div 
                    className='body-preview-review'
                    style={{padding:isMobileVersion ? 0 : "32px 0 32px 32px"}}
                >
                    <div className='padding-right content-preview-review' style={{paddingRight: isMobileVersion ? 0 : 32,overflowY:"auto",overflowX:"hidden",height:"auto",maxHeight: isMobileVersion ? "100%" :"calc(100vh - 251px)"}}>
                        {!isMobileVersion && <div className='head-badge' style={{background:statusCurrModal === 1 ? headBadge100 : headBadgeNot100,display:"flex",alignItems:"center",padding:"12px",borderRadius:8,marginBottom:20}}>
                            <div style={{marginRight:10}}>
                                <Image preview={false} width={37} height={37} src={statusCurrModal === 1 ? ic_accepted_review:ic_declined_review} alt='icon grade head' />
                            </div>
                            <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"flex-start",lineHeight:"normal"}}>
                                <div style={{fontSize:14,fontWeight:500,marginBottom:4,color:statusCurrModal === 1 ? ColorTertiari : colorAlertRedDark}}>
                                    {
                                        statusCurrModal === 1 ? t('feature.feature_reviews.anchor.approved') : t('feature.feature_reviews.anchor.declined')
                                    }
                                </div>
                                <div style={{fontSize:14,color:colorTextDesc}}>
                                    {t('feature.feature_reviews.popup_result_review.accepted')}: {countAccepted}&nbsp;&nbsp;&nbsp;&nbsp;{t('feature.feature_reviews.popup_result_review.rejected')}: {countRejected}
                                </div>
                            </div>
                        </div>}
                        {!isMobileVersion && <div className='overall-feedback-preview' style={{border:"1px solid "+colorBorderInputForm,borderRadius:8,padding:"12px",marginBottom:24}}>
                            <div style={{fontSize:14,fontWeight:500}}>
                                {t('feature.feature_reviews.popup_review.overall_feedback')}
                            </div>
                            <div style={styles.textColorGrey}>
                                {
                                    currReview.length > 0 ?
                                    <>{overallFeedback}</>
                                    :
                                    <>-</>
                                }
                            </div>
                        </div>}
                        {
                            currReview && currReview.length > 0 ?
                            currReview.map((itemStage, index) => {
                                return <div className='stage-group-wrapper-preview' style={{position:"relative"}} key={index} name={`stage-group-wrapper-preview-${itemStage.review_id}-${itemStage.stage}`}>
                                    {
                                        // if answer more than 1 (different wrapper for PopOver)
                                        itemStage.answers.length > 1 ? (
                                            itemStage.answers.map((itemAns, indexAns) => (
                                                <div key={indexAns}>
                                                    {/* if type is text or html */}
                                                    {itemAns.answer_type === 1 || itemAns.answer_type === 3 ?
                                                        <div key={indexAns} style={{paddingTop:isMobileVersion ? 18 : 24}} className={`list-item-activity ${indexAns === 0 ? 'first-child' : ''}`}>
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-preview-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, color: isMobileVersion && colorTextTitleMobile, lineHeight: isMobileVersion && "20px", width: isMobileVersion ? "90%" : "100%", padding: isMobileVersion ? "0 18px" : "0"}}
                                                            >
                                                                
                                                            </div>
                                                            <div
                                                                className='activity-answer-preview-review'
                                                                dangerouslySetInnerHTML={{
                                                                    __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_name") : convertLink(convertEnter(itemAns.answer_text))
                                                                }}
                                                                style={{fontSize:14,color:colorTextDesc,marginBottom: isMobileVersion ? 0 : 23, lineHeight: isMobileVersion && "20px", width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                            >
                                                                
                                                            </div>
                                                        </div>
                                                    :
                                                        // if type is image
                                                        <div key={indexAns} style={{paddingTop:isMobileVersion ? 18 : 24}} className={`list-item-activity ${indexAns === 0 ? 'first-child' : ''}`}>
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-preview-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, lineHeight: isMobileVersion && "20px", width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                            >
                                                                
                                                            </div>

                                                            {/* if type is image and answer_text === '-' (optional answer from module) */}
                                                                {
                                                                  itemAns.answer_type === 2 && itemAns.answer_text === '-' ?
                                                                    <div
                                                                        className='activity-answer-preview-review'
                                                                        dangerouslySetInnerHTML={{
                                                                            __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_name") : convertLink(convertEnter(itemAns.answer_text))
                                                                        }}
                                                                        style={{fontSize:14,color:colorTextDesc,marginBottom: isMobileVersion ? 0 : 23, lineHeight: isMobileVersion && "20px", width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                                    >
                                                                        
                                                                    </div>
                                                                  :
                                                                    <div className='activity-answer-preview-review preview-answer-image'
                                                                        style={{
                                                                            fontSize:14,
                                                                            color:colorTextDesc,
                                                                            marginBottom: 0,
                                                                            width: isMobileVersion ? "90%" : "100%",
                                                                            paddingLeft: isMobileVersion ? "18px" : "0"
                                                                        }}>
                                                                        <Image className='image-preview-review' preview={false} width={isMobileVersion ? "100%" : 475} height={isMobileVersion ? "100%" : 300} fallback={defaultImage} src={itemAns.answer_text} style={{borderRadius:8,objectFit:"contain", transition: isMobileVersion && "none", pointerEvents: isMobileVersion && "auto", userSelect: isMobileVersion && "none", marginBottom: isMobileVersion ? 18 : 0}} onClick={() => {
                                                                          if (isMobileVersion) {
                                                                            setOpenModalZoomImage(true);
                                                                            setImageUrlZoom(itemAns.answer_text);
                                                                          }
                                                                        }}/>
                                                                    </div>
                                                                }
                                                        </div>
                                                    }
                                                </div>
                                            ))
                                        ) : (
                                            // if answer only 1 (same wrapper for PopOver)
                                            itemStage.answers.map((itemAns, indexAns) => (
                                                <div key={indexAns}>
                                                    {/* if type is text or html */}
                                                    {itemAns.answer_type === 1 || itemAns.answer_type === 3 ?
                                                        <div key={indexAns} style={{paddingTop:isMobileVersion ? 18 : 24}} className={`list-item-activity ${indexAns === 0 ? 'first-child' : ''}`}>
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-preview-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                            >
                                                                
                                                            </div>
                                                            <div
                                                                className='activity-answer-preview-review'
                                                                dangerouslySetInnerHTML={{
                                                                    __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_name") : convertLink(convertEnter(itemAns.answer_text))
                                                                }}
                                                                style={{fontSize:14,color:colorTextDesc,marginBottom: isMobileVersion ? 0 : 23, width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                            >
                                                                
                                                            </div>
                                                        </div>
                                                    :
                                                    // if type is image
                                                        <div key={indexAns} style={{paddingTop:isMobileVersion ? 18 : 24}} className={`list-item-activity ${indexAns === 0 ? 'first-child' : ''}`}>
                                                            <div
                                                                dangerouslySetInnerHTML={{__html: itemAns.question_text}}
                                                                className='activity-question-preview-review'
                                                                style={{fontWeight:500,fontSize:14,marginBottom:isMobileVersion ? 4 : 8, width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                            >
                                                                
                                                            </div>
                                                            
                                                            {/* if type is image and answer_text === '-' (optional answer from module) */}
                                                                {
                                                                  itemAns.answer_type === 2 && itemAns.answer_text === '-' ?
                                                                    <div
                                                                        className='activity-answer-preview-review'
                                                                        dangerouslySetInnerHTML={{
                                                                            __html: itemAns.answer_type === 6 ? convertLink6(itemAns.answer_text, "file_name") : convertLink(convertEnter(itemAns.answer_text))
                                                                        }}
                                                                        style={{fontSize:14,color:colorTextDesc,marginBottom: isMobileVersion ? 0 : 23, lineHeight: isMobileVersion && "20px", width: isMobileVersion ? "90%" : "100%", paddingLeft: isMobileVersion ? "18px" : "0"}}
                                                                    >
                                                                        
                                                                    </div>
                                                                  :
                                                                    <div className='activity-answer-preview-review preview-answer-image'
                                                                        style={{
                                                                            fontSize:14,
                                                                            color:colorTextDesc,
                                                                            marginBottom: 0,
                                                                            width: isMobileVersion ? "90%" : "100%",
                                                                            paddingLeft: isMobileVersion ? "18px" : "0"
                                                                        }}>
                                                                        <Image className='image-preview-review' preview={false} width={isMobileVersion ? "100%" : 475} height={isMobileVersion ? "100%" : 300} fallback={defaultImage} src={itemAns.answer_text} style={{borderRadius:8,objectFit:"contain", transition: isMobileVersion && "none", pointerEvents: isMobileVersion && "auto", userSelect: isMobileVersion && "none", marginBottom: isMobileVersion ? 18 : 0}} onClick={() => {
                                                                          if (isMobileVersion) {
                                                                            setOpenModalZoomImage(true);
                                                                            setImageUrlZoom(itemAns.answer_text);
                                                                          }
                                                                        }}/>
                                                                    </div>
                                                                }

                                                        </div>
                                                    }
                                                </div>
                                            ))
                                        )
                                    }
                                    
                                    <div style={{
                                        display:
                                            itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                            "flex" : "none",
                                        alignItems:"center",
                                        marginBottom: isMobileVersion ? 4 : 11,
                                        paddingLeft: isMobileVersion ? "18px" : "0",
                                    }}>
                                        <div style={{fontSize:14,fontWeight:500,lineHeight:"normal",color:colorTextTitle}}>
                                            Comment:
                                        </div>
                                    </div>
                                    <div style={{
                                        display:
                                            itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                            "flex" : "none",
                                        alignItems:"center",
                                        marginBottom:index === (currReview.length - 1) ? 0 : isMobileVersion ? 18 : 31,
                                        width: isMobileVersion ? "90%" : "100%",
                                        paddingLeft: isMobileVersion ? "18px" : "0"
                                    }}>
                                        <div style={{fontSize:14,color:colorTextDesc}}>
                                            {
                                                itemStage.notes !== undefined && itemStage.notes !== null && itemStage.notes !== "" ?
                                                <>{itemStage.notes}</>
                                                :
                                                <></>
                                            }
                                        </div>
                                    </div>
                                    <div className='icon-status-grade' style={{position:"absolute",right:0,top:0}}>
                                        <Image preview={false} width={68} height={68} src={itemStage.review_status === 1 ? ic_accepted_item_review : ic_rejected_item_review} alt='icon grade item' />
                                    </div>
                                </div>
                            })
                            :
                            <>
                            </>
                        }
                    </div>

                </div>

                {isMobileVersion && (<div style={{display:"flex",justifyContent:"center",alignItems:"center",padding:"18px"}}>
                  <Button
                    key="no-modal"
                    className="btn btn-sm btn-primary"
                    style={{
                      width: "100%",
                      borderRadius: "6px",
                      border: "1px solid " + colorButtonLogOut,
                      fontSize: "14px",
                      fontWeight: "500",
                      height: "40px",
                    }}
                    name="btn-cancel-modal"
                    onClick={() => setOpenModalPreview(!openModalPreview)}
                  >
                    {t('feature.feature_tm.close')}
                  </Button>
                </div>)}
            </Modal>

            <ModalIncompleteReview openModalIncomplete={openModalIncomplete} setOpenModalIncomplete={setOpenModalIncomplete} />

            <ModalCloseFormReview 
                openModalQuit={openModalQuit}
                setOpenModalQuit={setOpenModalQuit}
                setOpenModal={setOpenModal}
                setObjCombineForLocalStorage={setObjCombineForLocalStorage}
                setModuleIdOpened={setModuleIdOpened}
            />

            <ModalConfirmSubmitReview 
                openModalSubmit={openModalSubmit}
                setOpenModalSubmit={setOpenModalSubmit}
                submitReview={submitReview}
                objSubmitted={objSubmitted}
                totalAcceptSummary={totalAcceptSummary}
                totalDeclineSummary={totalDeclineSummary}
                setStatusDecision={setStatusDecision}
            />

            <Modal
              open={openModalZoomImage}
              onCancel={() => setOpenModalZoomImage(false)}
              footer={null}
              closable={false}
              style={{ maxWidth: isMobileVersion ? "90%" : "424px" }}
              centered
              transitionName="ant-fade"
              keyboard
              destroyOnClose
              className='modal-zoom-image'
            >
              {/* Close Button */}
              <div style={{ position: "absolute", top: "-44%", right: 0, zIndex: 10 }}>
                <CloseOutlined
                  onClick={() => setOpenModalZoomImage(false)}
                  style={{
                    fontSize: 18,
                    color: "#fff",
                    // textShadow: "0 0 6px rgba(0,0,0,0.5)",
                    cursor: "pointer",
                    // background: "rgba(0,0,0,0.18)",
                    borderRadius: "50%",
                    padding: 2,
                  }}
                />
              </div>

              {/* Gambar */}
              <img
                src={imageUrlZoom}
                alt="Modal"
                style={{
                  width: "100%",
                  maxHeight: "60vh",
                  objectFit: "cover",
                  borderRadius: 12,
                  display: "block",
                }}
              />
            </Modal>
        </>
    )
}

export default ListUserReviewed