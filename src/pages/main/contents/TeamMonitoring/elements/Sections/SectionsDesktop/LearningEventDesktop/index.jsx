import React, { useState } from 'react'
import { Card, Row, Col, List, Button, Image, Modal, Skeleton, ConfigProvider } from 'antd'
import { Link } from "react-router-dom";
import { ClockCircleOutlined, CloseOutlined } from '@ant-design/icons'

import { Loader } from "../../../../../../../../components/Loader";
import ic_membersevent_learningevent from "../../../../../../../../assets/images/svgs/ic_membersevent_learningevent.svg";
import { ColorPrimary, ColorSecondary, colorTextTitle, colorTextDesc } from '../../../../../../../../config/constant/color/index'
import ICalendar from '../../../../../../../../assets/images/custom_svgs/ICalendar'
import IClock from '../../../../../../../../assets/images/custom_svgs/IClock'
import ILocation from '../../../../../../../../assets/images/custom_svgs/ILocation'
import IMic from '../../../../../../../../assets/images/custom_svgs/IMic'

// import styles
import styles from './styles'

// for translate
import { useTranslation } from 'react-i18next';

import useActions from './hooks/useActions'

const LearningEventDesktop = ({ setIsEmptyEvent, isEmptyStatus, stateLoad }) => {
    const { t, i18n } = useTranslation();
    
    const [ modalDate, setModalDate ] = useState(false)

    const { 
        loadingListEvent,
        dataListEvent,
        fetchDetailEventUser,
        loadingEventDetail,
        dataEventDetail,
        confirmUser,
        notConfirmUser,
        declineUser
     } = useActions(setIsEmptyEvent, stateLoad);

     const handleOpen = (idEvent) => {
        setModalDate(true)
        fetchDetailEventUser(idEvent)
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
            <Card style={styles.cardStyle} bordered={true} bodyStyle={styles.bodyStyleCard}>
                <Row style={styles.rowStyle}>
                    <Col span={14} style={styles.colLEStyle}>
                        <div style={styles.LEWording}>
                            {t('feature.feature_tm.learning_event')}
                        </div>
                    </Col>
                    <Col span={10}>
                        <Link to={`/team-monitoring/event/detail`} name="btn-link-showcalendar-team-monitoring">
                            <Button
                                    className='btn-showcalendar-teammonitoring'
                                    style={styles.btnShow}
                                >
                                    <span style={styles.lineheightNormal}>{t('feature.feature_tm.show_calendar')}</span>
                            </Button>
                        </Link>
                    </Col>
                </Row>
                <Row>
                    <div className={`card-listlearningevent ${isEmptyStatus ? "limit-list-empty-event" : "limit-list-168-event"}`} style={styles.width100}>
                        {
                            loadingListEvent ? <Loader />
                            :
                            <List
                                className='limit-list text-start w-100 list-event'
                                itemLayout="horizontal"
                                dataSource={dataListEvent}
                                size="medium"
                                renderItem={(item, index) => (
                                    <List.Item 
                                        key={item.id} 
                                        data-id={item.id} 
                                        id="list-data-event-teammonitoring"
                                        onClick={() => handleOpen(item.id)}
                                    >
                                        <List.Item.Meta
                                            className='align-items-center'
                                            title={item.fullname}
                                            description={
                                                <div style={styles.flexStart}>
                                                    <div style={styles.dateRange}>
                                                        {item.date_range}
                                                    </div>
                                                    <div className='upcoming-events-title-tm' style={styles.title}>
                                                        {item.title}
                                                    </div>
                                                    <div style={styles.footerListWrapper} className={index+1 < dataListEvent.length ? 'footer-list-event' : ''}>
                                                        <div style={styles.wrapperClock}>
                                                            <div style={styles.margin6}>
                                                                <IClock fill={colorTextDesc} width={12} height={12} />
                                                            </div>
                                                            <div style={styles.colorFooter}>
                                                                {item.time_range}
                                                            </div>
                                                        </div>
                                                        <div style={styles.wrapperMember}>
                                                            <div style={styles.margin6flex}>
                                                                <img src={ic_membersevent_learningevent} style={styles.sizeImgMember} />
                                                            </div>
                                                            <div style={styles.colorFooter}>
                                                                {item.total_users} {t('feature.feature_tm.member')}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            }
                                        />
                                    </List.Item>
                                )}
                            />
                        }
                    </div>
                </Row>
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

export default LearningEventDesktop