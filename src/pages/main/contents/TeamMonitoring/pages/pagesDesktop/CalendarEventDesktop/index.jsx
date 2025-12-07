import React, { useState, useEffect, useRef } from 'react'
import { Card, Modal, Tooltip, Typography, Skeleton, Row, Col, ConfigProvider } from 'antd'
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { CloseOutlined } from "@ant-design/icons";
import { useOutletContext } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'

import moment from 'moment'
import 'moment/dist/locale/id'

import ICalendar from '../../../../../../../assets/images/custom_svgs/ICalendar'
import IClock from '../../../../../../../assets/images/custom_svgs/IClock'
import ILocation from '../../../../../../../assets/images/custom_svgs/ILocation'
import IMic from '../../../../../../../assets/images/custom_svgs/IMic'
import useActions from './hooks/useActions'

// for translate
import { useTranslation } from 'react-i18next';

import { whiteColor, teamMonitoringText, borderShowTeam, closeIconBackground, backgroundBorderShowTeam, ColorPrimary, ColorSecondary, colorTextTitle, colorTextDesc } from '../../../../../../../config/constant/color/index';

import styles from './styles'

const { Text } = Typography;

const CalendarEventDesktop = () => {
    const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
    const { t, i18n } = useTranslation();
    const localeDate = i18n.language === 'en' ? 'en' : 'id';
    const [ TMOutlet ] = useOutletContext();
    const [ modalDate, setModalDate ] = useState(false)
    const [ellipsis, setEllipsis] = useState(true);
    const [ currMonthRangeDate, setCurrMonthRangeDate] = useState();
    const [ idEvent, setIdEvent] = useState(0);

    const { 
        loadingCal,
        dataCal,
        loadingEventDetail,
        dataEventDetail,
        confirmUser,
        notConfirmUser,
        declineUser
     } = useActions(currMonthRangeDate, modalDate, idEvent);
    
    const {
        setHomeTitle,
        location
    } = TMOutlet

    const calendarRef = useRef()

    useEffect(() => {
        setHomeTitle(t('feature.feature_tm.calendar'))
    },[reRenderMenu])

    const handleToday = () => {
        const calendarApi = calendarRef.current.getApi();
        calendarApi.today();
    };

    const handleDateClick = (arg) => {
        // console.log(arg.event.title)
        setIdEvent(arg.event.id)
        setModalDate(!modalDate)
    }

    // const eventData = [
    //     {
    //         id:2235, testprop:"prop 0", title: 'Intermediate Credit Training Phase 1', start: '2024-03-07', end: '2024-03-10',color:"#F16F24",textColor:"#FFFFFF"
    //     },
    //     {
    //         id:2234, testprop:"prop 1", title: 'Basic Credit Training', start: '2024-03-09', end: '2024-03-10',color:"#F16F24",textColor:"#FFFFFF"
    //     },
    //     {
    //         id:2236, testprop:"prop 2", title: 'Performance Boost Summit', start: '2024-03-23', end: '2024-03-26',color:"#F16F24",textColor:"#FFFFFF"
    //     },
    //     {
    //         id:2237, testprop:"prop 3", title: 'Empowerment Summit for Goal Attainment: this is long text', start: '2024-03-29', end: '2024-03-30',color:"#F16F24",textColor:"#FFFFFF"
    //     }
    // ]

    const renderEventContent = (eventInfo) => {
        return(
          <>
            <Text
                style={
                    ellipsis
                        ? {
                            width: '100%',
                        }
                        : undefined
                }
                ellipsis={
                    ellipsis
                        ? {
                            tooltip: {
                                title:eventInfo.event.title,
                                placement:'topLeft',
                                arrow:false
                            }
                        }
                        : false
                }
            >
                {eventInfo.event.title}
            </Text>
          </>
        )
    }


    return(
        <ConfigProvider 
            theme={{
                token:{
                    fontFamily: 'Roboto',
                    borderRadiusLG: '24px'
                }
            }}
        >
            <Card className='card-calendar-teammonitoring' style={styles.cardStyle} bordered={true} bodyStyle={styles.bodyStyle}>
                <FullCalendar
                    locale={localeDate}
                    plugins={[
                        dayGridPlugin,
                        timeGridPlugin,
                        interactionPlugin,
                    ]}
                    customButtons= {{
                        today: { text: t('feature.feature_tm.today'), click: () => handleToday() }
                    }}
                    headerToolbar={{
                        left: "prev,next today",
                        center: "title",
                        right: "",
                    }}
                    datesSet={
                        (event) => {
                            // call every onChange Month
                            const dateCurr = {}
                            dateCurr.startStr = event.startStr
                            dateCurr.endStr = event.endStr
                            setCurrMonthRangeDate(dateCurr)
                        }
                    }
                    eventClick={handleDateClick}
                    firstDay={1}
                    initialView="dayGridMonth"
                    editable={false}
                    selectable={false}
                    selectMirror={true}
                    dayMaxEvents={true}
                    events={dataCal}
                    eventDidMount={info =>{
                        // spacing between events
                        info.el.style.borderBottomWidth = '2px'
                        info.el.style.borderRadius = '3px'                       
                    }}
                    eventContent={renderEventContent}
                    ref={calendarRef}
                />
            </Card>

            <Modal 
                className='modal-detail-date'
                open={modalDate}
                closeIcon={
                    <div style={styles.wrapperClosed}
                        id="btn-view-close-detail-calendar"
                    >
                        <CloseOutlined style={styles.closeIcon}/>
                    </div>
                }
                width={564}
                onCancel={() => {
                    setTimeout(() => {
                        document.getElementById("content-popup-events-calendar").scrollTo(0,0);
                    }, 200);
                    setModalDate(!modalDate)
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={styles.borderradius24}
                title={dataEventDetail !== undefined && dataEventDetail !== null && loadingEventDetail === false ? dataEventDetail.title : <Skeleton.Input active size={18} style={{minWidth:150}} />}
            >
                {
                    dataEventDetail !== undefined && dataEventDetail !== null ?
                        loadingEventDetail === false ?
                            <div id='content-popup-events-calendar' style={styles.wrapperOut}>
                                    <div style={styles.descWrap}>
                                        {dataEventDetail.description}
                                    </div>
                                    <div style={styles.marginBottom31}>
                                        <Row style={styles.marginBottom11}>
                                            <Col span={12} style={styles.flexAlignCenter}>
                                                <div style={styles.marginRight8FlexAlignCenter}>
                                                    <ICalendar width={16} height={16} fill={ColorPrimary} />
                                                </div>
                                                <div style={styles.textDetailInfo}>
                                                    {dataEventDetail.date_range}
                                                </div>
                                            </Col>
                                            <Col span={12} style={styles.flexAlignCenter}>
                                                <div style={styles.marginRight8FlexAlignCenter}>
                                                    <ILocation width={16} height={16} fill={ColorPrimary} />
                                                </div>
                                                <div style={styles.textDetailInfo}>
                                                    {dataEventDetail.location}
                                                </div>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col span={12} style={styles.flexAlignCenter}>
                                                <div style={styles.marginRight8FlexAlignCenter}>
                                                    <IClock width={16} height={16} fill={ColorPrimary} />
                                                </div>
                                                <div style={styles.textDetailInfo}>
                                                    {dataEventDetail.time_range}
                                                </div>
                                            </Col>
                                            <Col span={12} style={styles.flexAlignCenter}>
                                                <div style={styles.marginRight8FlexAlignCenter}>
                                                    <IMic width={16} height={16} fill={ColorPrimary} />
                                                </div>
                                                <div style={styles.textDetailInfo}>
                                                    {dataEventDetail.trainer}
                                                </div>
                                            </Col>
                                        </Row>
                                    </div>
                                    <div>
                                        <div style={styles.marginBottom20}>
                                            <span style={styles.spanMemberConfirmed}>{t('feature.feature_tm.confirmed')} ({confirmUser.length})</span>
                                            <div className='list-member-datemodal' style={{display:confirmUser.length > 0 ? "block" : "none"}}>
                                                <ul>
                                                    {
                                                        confirmUser.length > 0 ?
                                                        confirmUser.map((member) => 
                                                            <li key={member.id}>
                                                                {member.firstname} {member.lastname}
                                                            </li>
                                                        )
                                                        :
                                                        ""
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                        <div style={styles.marginBottom20}>
                                            <span style={styles.spanMemberNotConfirmed}>{t('feature.feature_tm.not_confirmed')} ({notConfirmUser.length})</span>
                                            <div className='list-member-datemodal' style={{display:notConfirmUser.length > 0 ? "block" : "none"}}>
                                                <ul>
                                                    {
                                                        notConfirmUser.length > 0 ?
                                                        notConfirmUser.map((member) => 
                                                            <li key={member.id}>
                                                                {member.firstname} {member.lastname}
                                                            </li>
                                                        )
                                                        :
                                                        ""
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                        <div style={styles.marginBottom20}>
                                            <span style={styles.spanMemberDeclined}>{t('feature.feature_tm.declined')} ({declineUser.length})</span>
                                            <div className='list-member-datemodal' style={{display:declineUser.length > 0 ? "block" : "none"}}>
                                                <ul>
                                                    {
                                                        declineUser.length > 0 ?
                                                        declineUser.map((member) => 
                                                            <li key={member.id}>
                                                                {member.firstname} {member.lastname}
                                                            </li>
                                                        )
                                                        :
                                                        ""
                                                    }
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        :
                            <div id='content-popup-events-calendar' style={styles.wrapperOut}>
                                <div style={styles.descWrap}>
                                    <Skeleton paragraph={{rows: 4}} size={18} active />
                                </div>
                                <div style={styles.marginBottom31}>
                                    <Row style={styles.marginBottom11}>
                                        <Col span={12} style={styles.flexAlignCenter}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </Col>
                                        <Col span={12} style={styles.flexAlignCenter}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col span={12} style={styles.flexAlignCenter}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </Col>
                                        <Col span={12} style={styles.flexAlignCenter}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </Col>
                                    </Row>
                                </div>
                                <div>
                                    <div style={styles.marginBottom20}>
                                        <Skeleton.Input active size={18} style={{minWidth:100}} />
                                        <div className='list-member-datemodal' style={{display:confirmUser.length > 0 ? "block" : "none"}}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </div>
                                    </div>
                                    <div style={styles.marginBottom20}>
                                        <Skeleton.Input active size={18} style={{minWidth:100}} />
                                        <div className='list-member-datemodal' style={{display:notConfirmUser.length > 0 ? "block" : "none"}}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </div>
                                    </div>
                                    <div style={styles.marginBottom20}>
                                        <Skeleton.Input active size={18} style={{minWidth:100}} />
                                        <div className='list-member-datemodal' style={{display:declineUser.length > 0 ? "block" : "none"}}>
                                            <Skeleton.Input active size={18} style={{minWidth:150}} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                    :
                        <div id='content-popup-events-calendar' style={styles.wrapperOut}>
                            <div style={styles.descWrap}>
                                <Skeleton paragraph={{rows: 4}} size={18} active />
                            </div>
                            <div style={styles.marginBottom31}>
                                <Row style={styles.marginBottom11}>
                                    <Col span={12} style={styles.flexAlignCenter}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </Col>
                                    <Col span={12} style={styles.flexAlignCenter}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </Col>
                                </Row>
                                <Row>
                                    <Col span={12} style={styles.flexAlignCenter}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </Col>
                                    <Col span={12} style={styles.flexAlignCenter}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </Col>
                                </Row>
                            </div>
                            <div>
                                <div style={styles.marginBottom20}>
                                    <Skeleton.Input active size={18} style={{minWidth:100}} />
                                    <div className='list-member-datemodal' style={{display:confirmUser.length > 0 ? "block" : "none"}}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </div>
                                </div>
                                <div style={styles.marginBottom20}>
                                    <Skeleton.Input active size={18} style={{minWidth:100}} />
                                    <div className='list-member-datemodal' style={{display:notConfirmUser.length > 0 ? "block" : "none"}}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </div>
                                </div>
                                <div style={styles.marginBottom20}>
                                    <Skeleton.Input active size={18} style={{minWidth:100}} />
                                    <div className='list-member-datemodal' style={{display:declineUser.length > 0 ? "block" : "none"}}>
                                        <Skeleton.Input active size={18} style={{minWidth:150}} />
                                    </div>
                                </div>
                            </div>
                        </div>
                }
            </Modal>
        </ConfigProvider>
    )
}

export default CalendarEventDesktop