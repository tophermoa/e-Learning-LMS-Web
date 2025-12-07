import React, { useEffect, useState } from 'react'
import { Card, Row, Col, Button, Image, List, Progress, Skeleton, ConfigProvider, Modal, Divider } from 'antd'
import { Link, useNavigate } from "react-router-dom";
import InfiniteScroll from 'react-infinite-scroll-component';
import { CloseOutlined, SearchOutlined, DownOutlined, UpOutlined  } from '@ant-design/icons';

import { Loader } from "../../../../../../../../components/Loader";
import dummyImage from '../../../../../../../../assets/images/png/general/img_thumb_default.png'

import { ColorPrimary, textTitleDesc, progressBarTeamMonitoring } from '../../../../../../../../config/constant/color/index'
import useActions from './hooks/useActions'

import styles from './styles'

// for translate
import { useTranslation } from 'react-i18next';

const LearningStatusDesktop = ({ isEmptyEvent, setIsEmptyStatus, stateLoad }) => {
    const { t, i18n } = useTranslation();

    const [ openModal, setOpenModal ] = useState(false)
    const [ dataModal, setDataModal ] = useState()
    const [ userId, setUserId ] = useState()
    const [ userName, setUserName ] = useState()

    let navigate = useNavigate();

    const { 
        loadingTeamLearningStatus,
        dataLearningStatus,
        totalData,
        indexScrollLS,
        setIndexScrollLS,
        loadingLearningStatusDetail,
        dataLearningStatusDetail,
        fetchLearningStatusDetail
     } = useActions(setIsEmptyStatus, stateLoad);

     const handleNavigation = (id) => {
        navigate(`/team-monitoring/member/profile/${id}`)
    }

    

    const sortDataModal = () => {
        const selectedUser = dataLearningStatusDetail.find(item => item.user_id === userId);
        const dataSort = selectedUser.journeys.sort((first, sec) => first.progress - sec.progress)
        
        selectedUser.journeys = dataSort
        console.log(selectedUser)
        setDataModal(selectedUser)
    }
    const handleOpenModal = (data) => {
        fetchLearningStatusDetail()
        setOpenModal(true)
    }

    useEffect(() => {
        if(loadingLearningStatusDetail === false) sortDataModal()
    },[loadingLearningStatusDetail])

    const styleCardLearningStatus = {
        width:"100%"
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
            <Card style={styles.cardStyle} bordered={true} bodyStyle={styles.bodyStyle}>
                <Row style={styles.rowStyle}>
                    <Col span={14} style={styles.col14}>
                        <div style={styles.sizeLS}>
                            {t('feature.feature_tm.learning_status')}
                        </div>
                    </Col>
                </Row>
                <Row>
                    <div className={`card-teamlearningstatus ${isEmptyEvent ? "limit-list-empty" : "limit-list-168"}`} id='scrollable-learning-status' style={styleCardLearningStatus}>
                        {
                            loadingTeamLearningStatus ? <Loader />
                            :
                            <InfiniteScroll
                                dataLength={dataLearningStatus.length}
                                next={() => setIndexScrollLS(dataLearningStatus.length)}
                                hasMore={dataLearningStatus.length < totalData}
                                loader={
                                    <Skeleton
                                        paragraph={{
                                            rows: 1,
                                        }}
                                        active
                                    />
                                }
                                scrollableTarget="scrollable-learning-status"
                            >
                                <List
                                className='limit-list text-start w-100 list-team-learning-status'
                                itemLayout="horizontal"
                                dataSource={dataLearningStatus}
                                size="medium"
                                renderItem={(item, index) => (
                                    <List.Item 
                                        key={index} 
                                        data-id={index} 
                                        id="list-data-team-learning-status-teammonitoring"
                                        onClick={(e) => {handleOpenModal();setUserId(item.user_id);setUserName(item.fullname)}}
                                    >
                                        <List.Item.Meta
                                            className='align-items-center'
                                            title={
                                                <>
                                                    <span style={styles.fullname} className='name-learning-status-section'>
                                                        {item.fullname}
                                                    </span>
                                                </>
                                            }
                                            description={
                                                <div style={styles.size14}>
                                                    <span style={styles.totalOngoing}>
                                                        {item.total_ongoing}
                                                    </span>
                                                    <span style={styles.ongoingTitle}>
                                                        {t('feature.feature_tm.ongoing_program')}
                                                    </span>
                                                </div>
                                            }
                                        />
                                    </List.Item>
                                )}
                            />
                            </InfiniteScroll>
                        }
                    </div>
                </Row>
            </Card>

            <Modal 
                className='modal-detail-all-program modal-detail-progress-program'
                open={openModal}
                closeIcon={
                    <div style={styles.closeWrapper}
                        id="btn-modal-close-info-list-program-team-profile"
                    >
                        <CloseOutlined style={styles.icClose}/>
                    </div>
                }
                width={462}
                onCancel={() => {
                    setOpenModal(!openModal);
                    setUserId(undefined);
                    setUserName(undefined);
                }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={false}
                style={styles.borderRadius24}
                title={loadingLearningStatusDetail ? 
                    <Skeleton.Input active size={18} style={{minWidth:150}} /> 
                        : 
                        dataModal !== undefined && dataModal !== null ? dataModal.fullname : ""
                }
            >
                {
                    loadingLearningStatusDetail ?
                    <>
                            <div style={styles.titleOngoingWrap}>
                                <span style={styles.onGoingCount}>
                                    <Skeleton.Input active size={18} style={{minWidth:250}} />
                                </span>
                            </div>
                            <Divider style={styles.dividerStyle} />
                            <div style={styles.dataModalWrap}>
                                <div className='list-program-ongoing-team-profile' style={{
                                    marginBottom:10,
                                    display:"flex",
                                    alignItems:"center",
                                    paddingRight:"26px"
                                }}>
                                    {/* program progress circle */}
                                    <Progress 
                                        type="circle" 
                                        strokeColor={progressBarTeamMonitoring}
                                        percent={0} 
                                        size={40} 
                                    />
                                    <span style={styles.programNameStyle}>
                                        <Skeleton.Input active size={18} style={{minWidth:300}} />
                                    </span>
                                </div>
                                <div className='list-program-ongoing-team-profile' style={{
                                    marginBottom:10,
                                    display:"flex",
                                    alignItems:"center",
                                    paddingRight:"26px"
                                }}>
                                    {/* program progress circle */}
                                    <Progress 
                                        type="circle" 
                                        strokeColor={progressBarTeamMonitoring}
                                        percent={0} 
                                        size={40} 
                                    />
                                    <span style={styles.programNameStyle}>
                                        <Skeleton.Input active size={18} style={{minWidth:300}} />
                                    </span>
                                </div>
                                <div className='list-program-ongoing-team-profile' style={{
                                    marginBottom:10,
                                    display:"flex",
                                    alignItems:"center",
                                    paddingRight:"26px"
                                }}>
                                    {/* program progress circle */}
                                    <Progress 
                                        type="circle" 
                                        strokeColor={progressBarTeamMonitoring}
                                        percent={0} 
                                        size={40} 
                                    />
                                    <span style={styles.programNameStyle}>
                                        <Skeleton.Input active size={18} style={{minWidth:300}} />
                                    </span>
                                </div>
                                <div className='list-program-ongoing-team-profile' style={{
                                    marginBottom:10,
                                    display:"flex",
                                    alignItems:"center",
                                    paddingRight:"26px"
                                }}>
                                    {/* program progress circle */}
                                    <Progress 
                                        type="circle" 
                                        strokeColor={progressBarTeamMonitoring}
                                        percent={0} 
                                        size={40} 
                                    />
                                    <span style={styles.programNameStyle}>
                                        <Skeleton.Input active size={18} style={{minWidth:300}} />
                                    </span>
                                </div>
                                <div className='list-program-ongoing-team-profile' style={{
                                    marginBottom:10,
                                    display:"flex",
                                    alignItems:"center",
                                    paddingRight:"26px"
                                }}>
                                    {/* program progress circle */}
                                    <Progress 
                                        type="circle" 
                                        strokeColor={progressBarTeamMonitoring}
                                        percent={0} 
                                        size={40} 
                                    />
                                    <span style={styles.programNameStyle}>
                                        <Skeleton.Input active size={18} style={{minWidth:300}} />
                                    </span>
                                </div>
                            </div>
                        </>
                    
                    :

                        dataModal !== undefined && dataModal !== null ?
                        <>
                            <div style={{paddingRight:32}}>
                                <div style={styles.titleOngoingWrap}>
                                    <span style={styles.onGoingCount}>
                                        {t('feature.feature_tm.ongoing_program')} ({dataModal.total_ongoing})
                                    </span>
                                </div>
                                <Divider style={styles.dividerStyle} />
                            </div>
                            <div style={styles.dataModalWrap}>
                                {
                                    dataModal.journeys.length > 0 ? 
                                        dataModal.journeys.map((item, index) => 
                                        (
                                            item.is_completed < 1 ? 
                                                <div className='list-program-ongoing-team-profile' key={index} style={{
                                                    marginBottom:index < (dataModal.journeys.length - 1) ? "12px" : 0,
                                                    display:"flex",
                                                    alignItems:"center",
                                                    paddingRight:"26px"
                                                }}>
                                                    {/* program progress circle */}
                                                    <Progress 
                                                        type="circle" 
                                                        strokeColor={progressBarTeamMonitoring}
                                                        percent={item.progress} 
                                                        size={40} 
                                                    />
                                                    <span style={styles.programNameStyle}>
                                                        {/* program name */}
                                                        {item.name}
                                                    </span>
                                                </div>
                                            :
                                            null
                                        )
                                        )
                                    :
                                    null
                                }
                            </div>
                        </>
                        :
                        null
                }
            </Modal>
        </ConfigProvider>
    )
}

export default LearningStatusDesktop