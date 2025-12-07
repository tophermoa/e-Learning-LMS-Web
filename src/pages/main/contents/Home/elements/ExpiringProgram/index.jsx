import React from 'react'
import { Col, Row, Card, List, Typography, Image  } from 'antd'
import { useNavigate } from "react-router-dom";
import { WarningFilled } from '@ant-design/icons'
import { Loader } from "../../../../../../components/Loader";
import useActions from './hooks/useActions'
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";

// for translate
import { useTranslation } from 'react-i18next';

// styles
import styles from './styles'
import { underFiveDaysLeft, aboveFiveDaysLeft } from '../../../../../../config/constant/color/index'

const { Text } = Typography


const ExpiringCourses = ({ expiringLoading, listJourneyExpiring, isEmptySetter }) => {
    const { t, i18n } = useTranslation();
    const { loading, expiringJourney } = useActions(expiringLoading, listJourneyExpiring, isEmptySetter)
    
    let navigate = useNavigate();

    const handleNavigation = (id) => {
        navigate('/my-learning-journey/journey/'+id)
    }

    return(
        <Card bodyStyle={styles.cardStyle} bordered={false}>
            <Row>
                <Col span={24}>
                    <Row className='text-start'>
                        <Col span={24} className='fw-medium' style={styles.titleOverdue}>
                            {t('feature.home.main_content.overdue_in_a_month')}
                        </Col>
                        <Col span={24} style={{paddingRight:16}}>
                            <WarningFilled style={styles.iconWarning} /> &nbsp;
                            <Text style={styles.textWarning}>
                                {t('feature.home.main_content.lets_continue_before_late')}
                            </Text>
                        </Col>
                    </Row>
                </Col>
                <Col span={24}>
                    { loading ? <Loader /> : 
                        <List
                            className='limit-list text-start w-100 list-expiring'
                            itemLayout="horizontal"
                            dataSource={expiringJourney}
                            size="medium"
                            renderItem={(item, index) => (
                                <List.Item 
                                    key={index} 
                                    data-id={index} 
                                    id="list-data-expiring-in-month-home"
                                    onClick={() => handleNavigation(item.id)}
                                >
                                    <List.Item.Meta
                                        className='align-items-center'
                                        avatar={
                                                <Image 
                                                    width={39}
                                                    height={39}
                                                    preview={false}
                                                    style={styles.avatarImg} 
                                                    src={item.thumbnail} 
                                                    fallback={defaultImage}
                                                    alt="Program Expiring"
                                                />
                                        }
                                        title={item.name}
                                    />
                                    <div 
                                        className='d-flex flex-column align-items-center'
                                        style={{
                                            color: item.days_left <= 5 ? underFiveDaysLeft : aboveFiveDaysLeft
                                        }}
                                    >
                                        <div style={styles.numberDaysLeft}>{item.days_left}</div>
                                        <div style={styles.textDaysLeft}>{item.days_left > 1 ? <>{t('feature.home.main_content.days_left')}</> : <>{t('feature.home.main_content.day_left')}</>}</div>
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

export default ExpiringCourses