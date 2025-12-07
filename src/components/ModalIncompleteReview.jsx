import React from 'react'
import {
    Modal,
    Button,
    Row,
    ConfigProvider
} from 'antd'

// color config
import { textTitleHome, colorTextDesc, colorTextTitleMobile } from '../config/constant/color/index'
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";

// for translate
import { useTranslation } from 'react-i18next';

const ModalIncompleteReview = ({ openModalIncomplete, setOpenModalIncomplete }) => {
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
                open={openModalIncomplete}
                maskClosable="false"
                closeIcon={false}
                // width={420}
                style={{ maxWidth: isMobileVersion ? "90%" : "420px" }}
                transitionName="ant-fade"
                centered
                footer={null}
            >
                <div style={{textAlign:'center', padding:isMobileVersion ? "20px" :'32px'}}>
                    <div style={{fontSize:isMobileVersion ? 16 :'22px', color:isMobileVersion ? colorTextTitleMobile : textTitleHome, fontWeight:'500', marginBottom: isMobileVersion && 8}}>{t('feature.feature_reviews.popup_review.incomplete_data')}</div>
                    <p style={{color:colorTextDesc,fontSize:isMobileVersion ? 12 :16, fontWeight: isMobileVersion && 400}}>{t('feature.feature_reviews.popup_review.fill_in_required_fields')}</p>

                    <Button 
                        className="btn btn-sm btn-primary btn-block" 
                        style={{ borderRadius: '6px', border: 'none', fontWeight:'500', marginTop: isMobileVersion ? 24 : '30px', height:isMobileVersion ? "40px" : '48px' }}
                        name="btn-ok-change-password"
                        onClick={() => setOpenModalIncomplete(false)}
                    >
                        {t('feature.feature_reviews.popup_review.ok')}
                    </Button>
                </div>
            </Modal>
        </ConfigProvider>
    )
}

export default ModalIncompleteReview