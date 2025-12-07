import React from 'react'
import { Progress, Col, Row, Card, List, Typography, Image  } from 'antd'
import { useNavigate } from "react-router-dom";
import { RiseOutlined } from '@ant-design/icons'
import { Loader } from "../../../../../../components/Loader";
import useActions from './hooks/useActions'

// for translate
import { useTranslation } from 'react-i18next';

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";

// color config
import { ColorPrimary, textTitleDesc, progressBarCircle } from '../../../../../../config/constant/color/index'

// import styles
import styles from './styles'

const { Text } = Typography

const OngoingPrograms = ({ onGoingProgramLoading, listJourneyDataOngoingProgram, isEmptySetter, listAllData }) => {
    const { t, i18n } = useTranslation();
    const { loading, totalOngoingJourneyCompleted, totalOngoingJourney, ongoingJourney } = useActions(onGoingProgramLoading, listJourneyDataOngoingProgram, isEmptySetter, listAllData)
    
    let navigate = useNavigate();

    // count percentage based on Module Completed and total Modules
    const countPercentageModules = (idJourney) => {
        // initiate count
        let m_completed = 0;
        let m_total_module = 0;

        // find journey that has same id with idJourney from listAllData Main 
        const selectedJourney = listAllData.find((dataJourney) =>
            (idJourney === parseInt(dataJourney.id))
        )
        
        // counting all completed module and total module for sorting
        selectedJourney.course.map((module) =>{
            m_completed += module.total_completed
            m_total_module += module.total_module
        })
        return Math.round((m_completed/m_total_module) * 100)
    }

    const handleNavigation = (id) => {
        navigate('/my-learning-journey/journey/'+id)
    }
      
    return(
        <Card bodyStyle={styles.cardBodyStyle} bordered={false}>
            <Row>
                <Col span={24}>
                    <Row className='text-start'>
                        <Col span={24} className='fw-medium' style={styles.titleOngoingProgram}>
                            {t('feature.home.main_content.ongoing_program')}
                        </Col>
                        {/* <Col span={24}>
                            <RiseOutlined style={{color:ColorPrimary}} /> &nbsp;
                            <Text style={{fontSize:"14px",verticalAlign:"top",lineHeight:"normal",color:textTitleDesc,fontWeight:"500"}}>
                                {totalOngoingJourneyCompleted}/{totalOngoingJourney} Program Completed
                            </Text>
                        </Col> */}
                    </Row>
                </Col>
                <Col span={24}>
                    { loading ? <Loader /> : 
                        <List
                            className='limit-list text-start w-100 list-ongoing-program'
                            itemLayout="horizontal"
                            dataSource={ongoingJourney}
                            size="medium"
                            renderItem={(item, index) => (
                                <List.Item 
                                    key={index} 
                                    data-id={index} 
                                    id="list-data-ongoing-program-home"
                                    onClick={() => handleNavigation(item.id)}
                                >
                                    <List.Item.Meta
                                        className='align-items-center'
                                        avatar={
                                                <Image 
                                                    width={39}
                                                    height={39}
                                                    preview={false}
                                                    style={styles.avatarStyle} 
                                                    src={item.thumbnail} 
                                                    fallback={defaultImage}
                                                    alt="Program Ongoing"
                                                />
                                        }
                                        title={item.name}
                                    />
                                    <div 
                                        className='d-flex flex-column align-items-center'
                                        name="progress-bar-module"
                                    >
                                        <Progress 
                                            type="circle" 
                                            strokeColor={progressBarCircle}
                                            percent={countPercentageModules(item.id)} 
                                            size={39} 
                                        />
                                    </div>
                                </List.Item>
                            )}
                        />
                    }
                </Col>
            </Row>
        </Card>
    )
}

export default OngoingPrograms