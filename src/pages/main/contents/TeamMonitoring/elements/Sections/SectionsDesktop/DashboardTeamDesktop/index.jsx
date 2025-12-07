import React, { useEffect, useState } from 'react'
import { Col, Row, Card, Flex, Space, Progress, Button, Image } from 'antd'
import { Link, useOutletContext } from "react-router-dom";
import IcTotalMembersCard from '../../../../../../../../assets/images/svgs/ic_cardteamprogram_teammonitoring.svg'
import {  LoadingOutlined } from "@ant-design/icons";
import { Loader } from "../../../../../../../../components/Loader";
import useActions from './hooks/useActions'

import dummyImage from '../../../../../../../../assets/images/png/general/img_thumb_default.png'

import { progressBarTeamMonitoring } from '../../../../../../../../config/constant/color/index'

// for translate
import { useTranslation } from 'react-i18next';

// import styles
import styles from './styles'

const DashboardTeamDesktop = () => {
    const { t, i18n } = useTranslation();
    const [ TMOutlet ] = useOutletContext();

    const {
        stateLoad,
        stateLoadingOverview,
        setIsEmptyDashboard,
        setStateLoadingOverview, // setStateLoadingOverview is from Anchor Page Team Monitoring
        setStateDataOverview // setStateDataOverview is from Anchor Page Team Monitoring
    } = TMOutlet

    const { 
        loadingOverview,
        programs,
        dataOverview
     } = useActions(setStateLoadingOverview, setStateDataOverview);

     const countProgress = (total_completed_user, total_user) => {
        return (total_completed_user/total_user) * 100
     }

     useEffect(() => {
        if(programs.length === 0) {
            setIsEmptyDashboard(true)
        } else {
            setIsEmptyDashboard(false)
        }
     },[programs])

    return(
        <>
            {
                !stateLoadingOverview && !stateLoad.stateLoadingEvent && !stateLoad.stateLoadingLearningStatus ?
                <>
                    <Card className='card-ongoingprogram-teammonitoring' style={styles.wrapperCardOngoing} bordered={true} bodyStyle={styles.bodyStyleCardOngoing}>
                        <Row style={styles.paddingRow}>
                            <div style={styles.totalOngoing}>
                                <span text-title='text-title-ongoing-team-program-team-monitoring'>{t('feature.feature_tm.ongoing_team_program')}</span> (
                                    {
                                        loadingOverview ? <LoadingOutlined style={{margin:0}} spin/> : 
                                        dataOverview !== undefined ? 
                                        programs.length
                                        :0
                                    }
                                )
                            </div>
                            {/* <div style={{width:"100%",height:"auto",overflowY:"auto",maxHeight:"calc(100vh - 311px)"}}> */}
                            <div style={{width:"100%",overflowY:"auto",overflowX:"hidden",height:programs.length > 0 ? "467px" : "auto"}}>
                                <Flex wrap="wrap" gap="large">
                                    {
                                        loadingOverview === false ?
                                        programs.length > 0 ?
                                            programs.map((item, index) => (
                                                <div key={item.program_id}>
                                                    <Row style={styles.rowCardStyle}>
                                                        <Space direction='vertical' size={0}>
                                                            <div style={styles.thumbnailWrapper}>
                                                                <Image preview={false} width={180} height={114} style={styles.thumbnailStyle} src={item.thumbnail} fallback={dummyImage} alt="Ongoing Team Program" />
                                                            </div>
                                                            <div style={styles.programNameWrapper}>
                                                                    <div className='break-dots-second-line' style={styles.programName}>
                                                                        {item.program_name}
                                                                    </div>
                                                            </div>
                                                            <div style={styles.middleWrapper}>
                                                                <img style={styles.membersCompleteImg} src={IcTotalMembersCard} alt='icon members completed' />
                                                                <span style={styles.membersCompleteWord}>
                                                                    {item.total_completed_user}/{item.total_user} {t('feature.feature_tm.member_completed')}
                                                                </span>
                                                            </div>
                                                            <div className='progress-bar-members-completed'>
                                                                <Progress 
                                                                    percent={countProgress(item.total_completed_user, item.total_user)} 
                                                                    type="line" 
                                                                    showInfo={false}
                                                                    strokeColor={progressBarTeamMonitoring}
                                                                />
                                                            </div>
                                                            <div>
                                                                <Link to={`/team-monitoring/journey/${item.program_id}`} data-index={item.program_id} name="btn-view-ongoing-team-team-monitoring">
                                                                    <Button className='btn-primary' block style={styles.btnView}>
                                                                        {t('feature.feature_tm.view')}
                                                                    </Button>
                                                                </Link>
                                                            </div>
                                                        </Space>
                                                    </Row>
                                                </div>
                                            ))
                                        :
                                            <>
                                                <span style={styles.noUser}>{t('feature.feature_tm.member_no_program')}</span>
                                            </>
                                        :
                                            <Loader />
                                    }
                                </Flex>
                            </div>
                        </Row>
                    </Card>
                </>
                :
                <Loader />
            }
        </>
    )
}

export default DashboardTeamDesktop