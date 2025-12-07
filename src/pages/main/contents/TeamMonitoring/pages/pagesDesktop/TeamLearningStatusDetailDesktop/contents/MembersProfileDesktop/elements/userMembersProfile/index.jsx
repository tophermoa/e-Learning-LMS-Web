import React, {useState, useEffect} from "react";
import { Avatar,  Col, ConfigProvider, Divider, Row, Skeleton } from "antd";
import { colorBackgroundPhotoProfileUser } from "../../../../../../../../../../../config/constant/color/index";

// import styles
import styles from './styles'
import moment from "moment";

// for translate
import { useTranslation } from 'react-i18next';

const UserMembersProfile = ({ detailUser}) => {
    const { t, i18n } = useTranslation();
    
    const localeDate = i18n.language === 'en' ? 'en' : 'id';
    


    return (
        <ConfigProvider 
            theme={{
                token:styles.themeToken
            }}
        >

            <div style={styles.contentWrapper}>
                <Row align={'middle'} justify={'space-between'}>
                    <Col>
                        <Row>
                            <Col>
                                {
                                    detailUser.username === undefined ?
                                    <>
                                        <Skeleton.Avatar active size={78} />
                                    </>
                                    :
                                    <>
                                        <Avatar size={78} src={detailUser.picture} style={styles.avatarStyle}>
                                            {
                                                detailUser.firstname && Array.from(detailUser.firstname)[0].toUpperCase()
                                            }
                                        </Avatar>
                                    </>
                                }
                            </Col>
                            
                            <Col style={styles.specProfile}>
                                <div style={styles.userFullname}>{detailUser.firstname} {detailUser.lastname}</div>
                                <Row>
                                    <Col style={styles.colRole}>
                                        <div>{t('feature.feature_tm.role')}</div>
                                        <div style={styles.valuePosition}>{detailUser.position == "" ? "-" : detailUser.position}</div>
                                    </Col>
                                    
                                    <Divider type="vertical" style={styles.heightAuto}/>
                                    
                                    <Col style={styles.marginLeftRight}>
                                        <div>{t('feature.feature_tm.username')}</div>
                                        <div style={styles.valuePosition}>{detailUser.username == "" ? "-" : detailUser.username}</div>
                                    </Col>

                                    <Divider type="vertical" style={styles.heightAuto}/>
                                    
                                    <Col style={styles.marginLeftRight}>
                                        <div>{t('feature.feature_tm.registered_on')}</div>
                                        <div style={styles.valuePosition}>{detailUser?.created_at ? moment(detailUser.created_at).locale(localeDate).format('DD MMMM YYYY') : "-"}</div>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </Col>
                    
                </Row>
            </div>
        </ConfigProvider>
    )
}

export default UserMembersProfile;