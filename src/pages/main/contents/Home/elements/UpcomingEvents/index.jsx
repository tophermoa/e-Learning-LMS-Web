import React from 'react'
import { Progress, Col, Row, Card, List, Typography, Image  } from 'antd'
import { useNavigate } from "react-router-dom";
import { RiseOutlined } from '@ant-design/icons'
import { Loader } from "../../../../../../components/Loader";
import useActions from './hooks/useActions'
import { useDispatch, useSelector } from 'react-redux'
import { setIsOpenModalUE, setEventDetailData } from '../../../../../../redux/features/upcoming_events/upcomingEventsSlice'
import IClock from '../../../../../../assets/images/custom_svgs/IClock'
import ILocation from '../../../../../../assets/images/custom_svgs/ILocation'

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";

// for translate
import { useTranslation } from 'react-i18next';

// color config
import { ColorPrimary, ColorSecondary, colorTextTitle, colorTextDesc } from '../../../../../../config/constant/color/index'

const UpcomingEvents = ({ eventsLoading, isEmptySetter }) => {
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch()
    
    const {
        loading,
        dataListEventUser,
        fetchDetailEventUser
    } = useActions(eventsLoading, isEmptySetter)

    const handleOpen = (idEvent) => {
        fetchDetailEventUser(idEvent)
    }

    return(
        <Card bodyStyle={{padding:"19px 0 20px 20px",boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)',borderRadius: '8px'}} bordered={false}>
            <Row>
                <Col span={24} style={{fontSize:"22px",fontWeight:500,textAlign:"left",marginBottom:15}}>
                    {t('feature.home.events.event_sec.upcoming_event')}
                </Col>
                <Col span={24}>
                    <List
                        className='limit-list text-start w-100 list-event-home'
                        itemLayout="horizontal"
                        dataSource={dataListEventUser}
                        size="medium"
                        renderItem={(item, index) => (
                            <List.Item 
                                key={index} 
                                data-id={index} 
                                id="list-data-upcoming-events-home"
                                onClick={() => handleOpen(item.id)}
                            >
                                <List.Item.Meta
                                        className='align-items-center'
                                        description={
                                            <div style={{
                                                display:"flex",
                                                flexDirection:"column",
                                                alignItems:"flex-start"
                                            }}>
                                                <div style={{marginBottom:7,display:"flex",alignItems:"center"}}>
                                                    <div style={{fontSize:14,fontWeight:"bold",color:ColorPrimary,marginRight:6}}>
                                                        {item.date_range}
                                                    </div>
                                                    <div style={{display:item.tentative === "tentatively" ? "block" : "none",lineHeight:"normal",padding:"3px 8px",borderRadius:50,background:"#F16F24",fontSize:12,fontWeight:"bold",color:"#FFFFFF"}}>
                                                        {t('feature.home.events.event_sec.tentative')}
                                                    </div>
                                                </div>
                                                <div className='upcoming-events-title break-dots-second-line' style={{marginBottom:11,fontSize:14,fontWeight:500,color:colorTextTitle,lineHeight:1.2,overflow:"hidden",textOverflow:"ellipsis"}}>
                                                    {item.title}
                                                </div>
                                                <div style={{display:"flex",flexDirection:"row",justifyContent:"flex-start"}}>
                                                    <div style={{minWidth:90,lineHeight:"normal",marginRight:24,display:"flex",flexDirection:"row",justifyContent:"flex-start",alignItems:"center"}}>
                                                        <div style={{marginRight:6,display:"flex"}}>
                                                            <IClock fill={"#67686D"} width={12} height={12} />
                                                        </div>
                                                        <div style={{fontSize:12,color:colorTextDesc}}>
                                                            {item.time_range}
                                                        </div>
                                                    </div>
                                                    <div style={{lineHeight:"normal",display:"flex",flexDirection:"row",justifyContent:"flex-start",alignItems:"center"}}>
                                                        <div style={{marginRight:6,display:"flex"}}>
                                                            <ILocation fill={"#67686D"} width={12} height={12} />
                                                        </div>
                                                        <div className='break-dots-first-line' style={{fontSize:12,color:colorTextDesc,overflow:"hidden",textOverflow:"ellipsis"}}>
                                                            {item.location} 
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        }
                                    />
                            </List.Item>
                        )}
                    />
                </Col>
            </Row>
        </Card>
    )
}

export default UpcomingEvents