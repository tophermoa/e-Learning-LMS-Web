import React, { useState } from 'react'
import {
    Modal,
    Button,
    Row,
    ConfigProvider,
    Radio
} from 'antd'
import { textTitleMyLearningJourney, ColorPrimary, textTitleHome, textTitleDesc, backgroundCard, colorTextDesc, ColorTertiari, colorAlertRedDark, colorTextTitleMobile, colorTextTitle } from '../config/constant/color/index'
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";

// for translate
import { useTranslation } from 'react-i18next';

const ModalConfirmSubmitReview = ({ openModalSubmit, setOpenModalSubmit, setOpenModal, submitReview, objSubmitted, totalAcceptSummary, totalDeclineSummary, setStatusDecision }) => {
    const { t, i18n } = useTranslation();

    const [ isRadioSelected, setIsRadioSelected ] = useState(false)

    const radioSelected = (e) => {
        setIsRadioSelected(true)
        setStatusDecision(e.target.value)
    };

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
                className='modal-confirm-submit-review'
                open={openModalSubmit}
                maskClosable="false"
                closeIcon={false}
                // width={424}
                style={{ maxWidth: isMobileVersion ? "90%" : "424px" }}
                transitionName="ant-fade"
                keyboard
                centered
                footer={
                    <Row style={{justifyContent:'space-between',padding:isMobileVersion ? "0px 20px 20px 20px" : "0 32px 32px", flexWrap: isMobileVersion && "nowrap",
                gap: isMobileVersion && "4%",}}>
                        <Button 
                            key="no-close"
                            className="btn btn-sm btn-secondary" 
                            style={{ width:isMobileVersion ? "48%" : "170px",borderRadius: '6px', border: '1px solid '+ColorPrimary, fontWeight:'500', height:isMobileVersion ? "40px" : '48px' }}
                            name="btn-cancel-submit-review"
                            onClick={() => setOpenModalSubmit(false)}
                            >
                                Back
                        </Button>
                        <Button 
                            key="yes-close"
                            className={`btn btn-sm btn-yes-review-submit`}
                            style={{ width:isMobileVersion ? "48%" : "170px",borderRadius: '6px', border: '1px solid '+ColorPrimary, fontWeight:'500', height:isMobileVersion ? "40px" : '48px',background:ColorPrimary,color:backgroundCard,borderColor:ColorPrimary }}
                            name="btn-yes-submit-review"
                            onClick={() => {
                                submitReview(objSubmitted)
                            }}
                            disabled={isRadioSelected ? false : true}
                            >
                                Submit
                        </Button>
                    </Row>
                }>
                    <div style={{textAlign:'center', marginBottom:isMobileVersion ? 24 :'30px',padding:isMobileVersion ? "20px 20px 0 20px" : "29px 32px 0"}}>
                        <div className='header-confirm-review'>
                            <p
                                style={{
                                    color: isMobileVersion ? colorTextTitleMobile : textTitleHome,
                                    fontSize: isMobileVersion ? 16 :22,
                                    fontWeight: 500,
                                    marginBottom: isMobileVersion ? 10 : 10
                                }}
                            >
                                Review Decision
                            </p>
                            <div className='number-confirm-review' style={{display:"flex",justifyContent:"center",alignItems:"center",gap:20,color:textTitleDesc,marginBottom:23, fontSize:isMobileVersion && 14, lineHeight: isMobileVersion && "18px", fontWeight:400}}>
                                <div>
                                    Answer Accepted: {totalAcceptSummary}
                                </div>
                                <div>
                                    Answer Rejected: {totalDeclineSummary}
                                </div>
                            </div>
                        </div>
                        <div
                            className="radio-confirm-review"
                            style={{ textAlign: "left", fontSize: 14 }}
                        >
                            <Radio.Group
                                onChange={radioSelected}
                                style={{ display: "flex", flexDirection: "column" }}
                            >
                                <Radio className='confirm-approved' value="1" style={{ marginBottom: isMobileVersion ? 10: 16,fontSize:isMobileVersion ? 14 : 16, color: isMobileVersion ? colorTextTitleMobile : colorTextTitle, fontWeight:500 }}>
                                    Approve
                                </Radio>
                                <Radio className='confirm-decline' value="0" style={{fontSize:isMobileVersion ? 14 : 16,color: isMobileVersion ? colorTextTitleMobile : colorTextTitle, fontWeight:500}}>
                                    Decline
                                </Radio>
                            </Radio.Group>
                        </div>
                    </div>
                </Modal>
        </ConfigProvider>
    )
}

export default ModalConfirmSubmitReview