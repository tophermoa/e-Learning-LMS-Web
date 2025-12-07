import React from 'react'
import {
    Modal,
    Button,
    Row,
    ConfigProvider
} from 'antd'
import { WarningFilled } from '@ant-design/icons'
import { textTitleMyLearningJourney, ColorPrimary, textDescPlayModule, textAlertQuit, colorTextTitleMobile} from '../config/constant/color/index'
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";

// for translate
import { useTranslation } from 'react-i18next';

const ModalCloseFormReview = ({ openModalQuit, setOpenModalQuit, setOpenModal, setObjCombineForLocalStorage, setModuleIdOpened }) => {
    const { t, i18n } = useTranslation();

    const screens = useBreakpoint();
    const isScallingVersion =
        (window?.innerWidth <= 991 && window.innerWidth >= 768) ||
        window?.innerWidth === 581;
    const isMobileVersion = screens.xs || isScallingVersion;

    return(
        <ConfigProvider
            theme={{
                components: {
                    Modal: {
                        borderRadiusLG:'16px',
                        borderRadiusSM:'16px',
                        borderRadiusXS:'16px'
                    }
                },
                token:{
                    borderRadiusLG: 28,
                    fontFamily: 'Roboto',
                    motionDurationMid:'0.2s'
                }
            }}
        >
            <Modal 
                className='modal-close-review'
                open={openModalQuit}
                maskClosable="false"
                closeIcon={false}
                // width={424}
                style={{ maxWidth: isMobileVersion ? "90%" : "424px" }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={
                    <Row style={{justifyContent:'space-between',padding: isMobileVersion ? "0px 20px 20px 20px" : "0 32px 32px", flexWrap: isMobileVersion && "nowrap",
                gap: isMobileVersion && "4%",}}>
                        <Button 
                            key="no-close"
                            className="btn btn-sm btn-secondary" 
                            style={{ width: isMobileVersion ? "48%" : "170px",borderRadius: '6px', border: '1px solid '+ColorPrimary, fontWeight:'500', height: isMobileVersion ? "40px" : '48px', fontSize: "14px" }}
                            name="btn-cancel-close-review"
                            onClick={() => setOpenModalQuit(false)}
                            >
                                {t('feature.feature_reviews.anchor.no')}
                        </Button>
                        <Button 
                            key="yes-close"
                            className="btn btn-sm btn-secondary" 
                            style={{ width: isMobileVersion ? "48%" : "170px",borderRadius: '6px', border: '1px solid '+ColorPrimary, fontWeight:'500', height: isMobileVersion ? "40px" : '48px', fontSize: "14px"}}
                            name="btn-yes-close-review"
                            onClick={() => {
                                setOpenModalQuit(false);
                                setOpenModal(false)
                                setTimeout(() => document.getElementsByClassName('content-form-review')[0].scrollTo(0, 0), 100);
                                setObjCombineForLocalStorage({}) // reset state localStorage save
                                setModuleIdOpened(0) // reset state localStorage save
                            }}
                            >
                                {t('feature.feature_reviews.anchor.yes')}
                        </Button>
                    </Row>
                }>
                    <div style={{textAlign:'center', marginBottom: isMobileVersion ? 24 : '30px',padding: isMobileVersion ? "20px 20px 0 20px" : "29px 32px 0"}}>
                        <p style={{color: isMobileVersion ? colorTextTitleMobile : textTitleMyLearningJourney,fontWeight:"500",fontSize: isMobileVersion ? 16 : "22px",margin:0,lineHeight:"normal"}}>{t('feature.feature_reviews.popup_confirm.quit_review')}</p>
                        <div style={{marginTop:"9px"}}>
                            <span style={{color:textDescPlayModule,fontSize:isMobileVersion ? 14 : 16}}>{t('feature.feature_reviews.popup_confirm.data_saved_warning')}</span>
                        </div>
                    </div>
            </Modal>
        </ConfigProvider>
    )
}

export default ModalCloseFormReview