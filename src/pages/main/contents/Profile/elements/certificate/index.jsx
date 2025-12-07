import React, { useState, useEffect, useCallback, useRef } from "react";
import moment from "moment";
import "moment/dist/locale/id";
import {
  Tabs,
  ConfigProvider,
  Card,
  Image,
  Button,
  Flex,
  Space,
  Skeleton,
  Modal,
  Tooltip,
} from "antd";
import ModalModuleDesc from "../../../../../../components/ModalModuleDesc";
import ProgramDesc from "../../../../../../components/ProgramDesc";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import badges_example from "../../../../../../assets/images/svgs/ic_badges_certificate.svg";
import {
  CloseOutlined,
  DownloadOutlined,
  LoadingOutlined,
  RightOutlined,
  LeftOutlined,
} from "@ant-design/icons";
import FileSaver from "file-saver";
import { useDispatch, useSelector } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";

import useActions from "./hooks/useActions";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// for translate
import { useTranslation } from "react-i18next";

// color config
import {
  textTitleProfile,
  ColorSecondary,
  textDescProfile,
  colorCloseIconProfile,
  colorBackgroundTab,
  textSelectedTabs,
  colorTabsIndicator,
  borderBtnFocus,
  ColorPrimary,
} from "../../../../../../config/constant/color/index";

import baseUrl from "../../../../../../config/config";

const Certificate = ({ achievements, journey, certificate, additional }) => {
  const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
  const { t, i18n } = useTranslation();

  const localeDate = i18n.language === "en" ? "en" : "id";

  const [certifItem, setCertifItem] = useState([]);
  const [programItem, setProgramItem] = useState([]);
  const [additionalItem, setAdditional] = useState([]);
  const [achievementItem, setAchievementItem] = useState([]);
  const [modalCertificate, setModalCertificate] = useState(false);
  const [modalProgram, setModalProgram] = useState(false);
  const [imageItem, setImageItem] = useState();
  const [modalProgramItem, setModalProgramItem] = useState([]);
  const [loadingCertif, setLoadingCertif] = useState();
  const [loadingProgram, setLoadingProgram] = useState();
  const [loadingAchievements, setLoadingAchievements] = useState();
  const [modalModule, setModalModule] = useState(false);
  const [modalModuleItem, setModalModuleItem] = useState([]);
  const [loadingAdditional, setLoadingAdditional] = useState();
  const [btnPrev, setBtnPrev] = useState();
  const [btnNext, setBtnNext] = useState();
  const [isOpenBadges, setIsOpenBadges] = useState(false);
  const [imgBadgesPopup, setImgBadgesPopup] = useState();
  const [dateBadgesPopup, setDateBadgesPopup] = useState();
  const [badgesNamePopup, setBadgesNamePopup] = useState();
  const [fromModuleBadgesPopup, setFromModuleBadgesPopup] = useState();

  const { loadingFetchPopupCertif, listCertifPopup, fetchListCertifPopup } =
    useActions(setModalCertificate);

  const sliderRef = useRef(null);

    const modifiedProgramChild = (data) => {
        const itemsModified = data.map((item, index) => {
            return (
                <Card key={index} data-id={index} style={{border:'none', width:'173px', lineHeight:'1.3'}} bodyStyle={{padding:0}}>
                    <Image width={173} height={123} preview={false} style={{objectFit:"cover",borderRadius:'8px'}} src={item.thumbnail} fallback={defaultImage} alt="Journey" />
                    <div style={{
                        fontSize:"14px",
                        fontWeight:"500",
                        color:textTitleProfile,
                        textAlign:"left",
                        marginTop:'10px',
                        marginBottom:'5px',
                        height:'35px'}}>
                            <div className='break-dots-second-line' style={{
                                overflow:"hidden",
                                textOverflow:"ellipsis"
                            }}>
                                {item.name}
                            </div>
                    </div>
                    
                    <div style={{fontWeight:'400', marginBottom:'20px', color:textDescProfile, fontSize:'12px'}}>{t('feature.feature_profile.sec_completed_program.completed_on')} <span style={{fontWeight:'500', fontSize:'12px', color:textTitleProfile}}>{moment(item.completed_date).locale(localeDate).format('DD MMM YYYY')}</span></div>

                    <Button 
                        className="btn btn-primary" 
                        block 
                        style={{fontSize:'12px', fontWeight:'500', borderRadius:'6px'}}
                        id="btn-overview-completed-program-user-profile"
                        data-index={index}
                        onClick={() => {
                            setModalProgramItem(item)
                            setModalProgram(!modalProgram)
                        }}
                    >{t('feature.feature_profile.sec_completed_program.overview')}</Button>
                </Card>
            )
        })
        setProgramItem([...itemsModified]);
        data.length == itemsModified.length ? setLoadingProgram(itemsModified.length):"";
    }

    const modifiedCertifChild = (data) => {
        const itemsModified = data.map((item, index) => {
            return(
                <Card key={index} data-id={index} style={{width:'173px', border:'none', minHeight:'250px', lineHeight:'1.3'}} bodyStyle={{padding:0}}>
                    {
                        item.file_name == undefined ? 
                        <Skeleton.Image active={active} /> :
                        <Image preview={false} src={item.file_name} width={173} height={122} style={{borderRadius:'12px'}} fallback={defaultImage} alt="Certificate"/>
                    }
                    
                    <Space direction='vertical' style={{width:"100%"}}>
                        <div style={{fontWeight:'500', color:textTitleProfile,marginTop:'10px', marginBottom:'5px', height:'30px'}}>
                            <div className='break-dots-second-line' style={{
                                overflow:"hidden",
                                textOverflow:"ellipsis"
                            }}>
                                {item.name_certif}
                            </div>
                        </div>

                        <div style={{marginBottom:'5px'}}>
                            <div style={{color:textDescProfile, fontSize:'12px', fontWeight:'400'}}>{t('feature.feature_profile.sec_certi.earned_on')} <span  style={{fontWeight:'500', color:textTitleProfile}}>{moment(item.recived).locale(localeDate).format('DD MMM YYYY')}</span></div>
                            <div className="break-dots-first-line" style={{color:textDescProfile, fontSize:'12px', fontWeight:'400',overflow:"hidden",textOverflow:"ellipsis"}}>{t('feature.feature_profile.sec_popup_completed_program.program')} <span style={{fontWeight:'500', color:textTitleProfile}}>{item.journey_name}</span></div>
                        </div>

                        <Button 
                            className="btn btn-primary btn-block" 
                            style={{ fontSize:'12px', 
                                    borderRadius:'6px',
                                    fontWeight:'500'
                            }}
                            id="btn-view-certificates-user-profile"
                            data-index={index}
                            onClick={() => {
                                fetchListCertifPopup(item.journey_id,item.course_id,item.module_id)
                            }}>
                                {t('feature.feature_profile.sec_certi.view')}
                        </Button>
                    </Space>

                </Card>
            )
        })
        setCertifItem([...itemsModified]);
        data.length == itemsModified.length ? setLoadingCertif(itemsModified.length) : "";
    }
    const modifiedAchievements = (data) => {
        const itemsModified = data.map((item, index) => {
            return (
                <Card key={index} data-id={index} style={{width:'173px', border:'none', textAlign:'center'}} bodyStyle={{padding:0}}>
                    {
                        item.logo == undefined ? 
                        <Skeleton.Image active={active} /> :
                        <Image width={80} height={80} preview={false} src={item.logo} fallback={badges_example}/>
                    }

                    <div className="break-dots-first-line" style={{fontWeight:'500',overflow:"hidden",textOverflow:"ellipsis", color:textTitleProfile,marginTop:'10px', marginBottom:'5px'}}>{item.name}</div>

                    <div>
                        <div style={{color:textDescProfile, fontSize:'12px', fontWeight:'400'}}>{t('feature.feature_profile.sec_badges.earned_on_badges')} <span  style={{fontWeight:'500', color:textTitleProfile}}>{moment(item.created_at).locale(localeDate).format('DD MMM YYYY')}</span></div>
                        <div className="break-dots-first-line" style={{overflow:"hidden",textOverflow:"ellipsis",color:textDescProfile, fontSize:'12px', fontWeight:'400'}}>{t('feature.feature_profile.sec_badges.from_badges')} <span style={{fontWeight:'500', color:textTitleProfile}}>{item.module}</span></div>

                    </div>
                    <Button 
                            className="btn btn-primary btn-block" 
                            style={{ 
                                fontSize:'12px', 
                                borderRadius:'6px',
                                fontWeight:'500',
                                marginTop:12
                            }}
                            id="btn-view-badges-user-profile"
                            data-index={index}
                            onClick={() => {
                                setImgBadgesPopup(item.logo);
                                setDateBadgesPopup(moment(item.created_at).locale(localeDate).format('DD MMM YYYY'))
                                setFromModuleBadgesPopup(item.module)
                                setBadgesNamePopup(item.name)
                                setIsOpenBadges(true)
                            }}>
                                {t('feature.feature_profile.sec_certi.view')}
                        </Button>
                </Card>
            )
        })
        setAchievementItem([...itemsModified]);
        data.length == itemsModified.length ? setLoadingAchievements(itemsModified.length) : "";
    }

    const modifiedAdditional = (data) => {
        const itemsModified = data.map((item, index) => {
            return(
                <Card key={index} data-id={index} style={{width:'173px', border:'none', minHeight:'250px', lineHeight:'1.3'}} bodyStyle={{padding:0}}>
                    {
                        item.thumbnail == undefined ? 
                        <Skeleton.Image active /> :
                        <Image preview={false} src={item.thumbnail} width={173} height={122} style={{borderRadius:'12px'}} fallback={defaultImage} alt="Additional Thumbnail"/>
                    }
                    
                    <Space direction='vertical' style={{width:"100%"}}>
                        <div style={{fontWeight:'500', color:textTitleProfile,marginTop:'10px', marginBottom:'5px', height:'30px'}}>
                            <div className='break-dots-second-line' style={{
                                overflow:"hidden",
                                textOverflow:"ellipsis"
                            }}>
                                {item.module_name}
                            </div>
                        </div>

                        <div style={{marginBottom:'5px'}}>
                            <div style={{color:textDescProfile, fontSize:'12px', fontWeight:'400'}}>{t('feature.feature_tm.completed_on')} <span  style={{fontWeight:'500', color:textTitleProfile}}>{moment(item.completed_date).locale(localeDate).format('DD MMM YYYY')}</span></div>
                            <div className="break-dots-first-line ellipsis-line" style={{color:textDescProfile, fontSize:'12px', fontWeight:'400'}}>{t('feature.feature_tm.from')} <span style={{fontWeight:'500', color:textTitleProfile}}>{item.journey_name}</span></div>
                        </div>

                        <Button 
                            className="btn btn-primary btn-block" 
                            style={{ fontSize:'12px', 
                                    borderRadius:'6px',
                                    fontWeight:'500'
                            }}
                            id="btn-overview-additional-members-profile"
                            data-index={index}
                            onClick={() => {
                                setModalModuleItem(item)
                                setModalModule(!modalModule)
                            }}>
                                {t('feature.feature_tm.overview')}
                        </Button>
                    </Space>

                </Card>
            )
        })
        setAdditional([...itemsModified]);
        console.log(itemsModified.length)
        data.length == itemsModified.length ? setLoadingAdditional(itemsModified.length) : "";
    }
    
    const items = [
        {
            key: '1',
            label: <div id="tab-certificates-user-profile">
                {t('feature.feature_profile.main_content.certificates')}
                {
                    loadingCertif != certificate.length ? <LoadingOutlined style={{margin:0}} spin/> : ` (${certificate.length})`
                }
            </div>,
            children: <Flex wrap="wrap" gap="40px 16px">
                {
                    loadingCertif == certificate.length ? 
                        certificate.length > 0 ? 
                            certifItem : 
                            <span style={{color:textDescProfile,fontWeight:500}}>{t('feature.feature_profile.sec_certi_empty.no_certificates_acquired')}</span>
                    :
                    ""
                }
            </Flex>,
        },
        {
            key: '2',
            label:  <div id="tab-badges-user-profile">
                {t('feature.feature_profile.main_content.badges')}
                {
                    loadingAchievements != achievements.length ? <LoadingOutlined style={{margin:0}} spin/> : ` (${achievements.length})`
                }
            </div>,
            children: <Flex wrap="wrap" gap="40px 16px">
                {
                    loadingAchievements == achievements.length ? 
                        achievements.length > 0 ? 
                            achievementItem : 
                            <span style={{color:textDescProfile,fontWeight:500}}>{t('feature.feature_profile.sec_badges_empty.no_badges_acquired')}</span>
                    :
                    ""
                }
            </Flex>,
        },
        {
            key: '3',
            label: 
            <Tooltip placement='bottom' arrow={false} title={t('feature.feature_tm.show_all_completed_programs')}>
                <div id="tab-completed-program-user-profile">
                    {t('feature.feature_profile.main_content.completed_program')}
                    {
                        loadingProgram != journey.length? <LoadingOutlined style={{margin:0}} spin/> : ` (${journey.length})`
                    }
                </div>
            </Tooltip>,
            children: <Flex wrap="wrap" gap="40px 16px">
                {
                    loadingProgram == journey.length ? 
                        journey.length > 0 ? 
                            programItem : 
                            <span style={{color:textDescProfile,fontWeight:500}}>{t('feature.feature_profile.sec_program_empty.no_program_completed')}</span>
                    :
                    ""
                }
            </Flex>,
        },
        {
            key: '4',
            label: 
                <Tooltip placement='bottom' arrow={false} title={t('feature.feature_tm.show_all_completed_modules')}>
                    <div id="tab-additional-program-user-profile">
                        {`${t('feature.feature_tm.additional_learning')} `}
                        {
                            loadingAdditional != additional.length ? <LoadingOutlined style={{margin:0}} spin/> : `(${additional.length})`
                        }
                    </div>
                </Tooltip>,
            children: <Flex wrap="wrap" gap="40px 16px">
                {
                    loadingAdditional == additional.length ? 
                        additional.length > 0 ? 
                            additionalItem : 
                            <span style={{color:textDescProfile,fontWeight:500}}>{t('feature.feature_tm.not_completed_any_module')}</span>
                    :
                    ""
                }
            </Flex>,
        },
    ];

    const downloadImageCertif = () => {
        let url = baseUrl+"/cots/certificate/download?link_file="
        
        if(imageItem.length > 1){
            const combineString = imageItem.join('~')
            FileSaver.saveAs(url+combineString);
        } else {
            FileSaver.saveAs(url+imageItem[0]);
        }
    }

    useEffect(() => {
        (certificate.length !== 0) ? modifiedCertifChild(certificate) : setLoadingCertif(0);

        (journey.length !== 0) ? modifiedProgramChild(journey) : setLoadingProgram(0);

        (achievements.length !== 0) ? modifiedAchievements(achievements) : setLoadingAchievements(0);
        (additional.length !== 0) ? modifiedAdditional(additional) : setLoadingAdditional(0);
    }, [certificate, journey, achievements, additional, reRenderMenu]);


    const handlePrev = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slidePrev();
    }, []);
        
    const handleNext = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slideNext();
    }, []);

    const onSwiperMove = (e) => {
        if(btnPrev !== null && btnNext !== null){
            if(e.activeIndex === 0){
                btnPrev.classList.add('hidden')
            } else {
                btnPrev.classList.remove('hidden')
            }

            if(e.activeIndex === (listCertifPopup.length - 1)){
                btnNext.classList.add('hidden')
            } else {
                btnNext.classList.remove('hidden')
            }
            
            setImageItem([...listCertifPopup])
        }
    }

    useEffect(() => {
        setTimeout(() => {
            setBtnPrev(document.querySelector("#id-btn-prev-certif-profile"))
            setBtnNext(document.querySelector("#id-btn-next-certif-profile"))
            setImageItem([...listCertifPopup])
        }, 500);
    },[modalCertificate])
    
    return (
        <ConfigProvider 
            theme={{
                components: {
                    Tabs: {
                        inkBarColor: colorTabsIndicator,
                        itemSelectedColor: textSelectedTabs,
                        itemColor: textDescProfile,
                        horizontalItemPadding:'0 12px 14px 12px'
                    }
                },
                token:{
                    fontFamily: 'Roboto',
                    colorPrimaryHover: borderBtnFocus,
                    colorPrimaryActive: borderBtnFocus,
                    borderRadiusLG: '32px'
                }
            }}
        >
      <div
        className="tabs-profile"
        style={{
          background: colorBackgroundTab,
          marginTop: "20px",
          padding: "20px 40px 40px 40px",
          borderRadius: "8px",
          boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
          lineHeight: "normal",
          textAlign: "left",
        }}
      >
        <Tabs defaultActiveKey="1" items={items} />
      </div>

      <Modal
        className="modal-badges"
        open={isOpenBadges}
        maskClosable={false}
        transitionName="ant-fade"
        width={424}
        onCancel={() => {
          setIsOpenBadges(false);
        }}
        keyboard
        centered
        footer={null}
        closeIcon={
          <div
            style={{
              padding: "5px 10px",
              background: colorCloseIconProfile,
              borderRadius: "50%",
              border: "none",
            }}
            id="btn-view-close-badges-user-profile"
          >
            <CloseOutlined
              style={{ color: textDescProfile, fontSize: "14px" }}
            />
          </div>
        }
        style={{ textAlign: "center" }}
      >
        <div style={{ padding: 32 }}>
          <Image
            width={200}
            height={200}
            preview={false}
            src={imgBadgesPopup}
            fallback={badges_example}
          />

          <div
            style={{
              fontWeight: "500",
              fontSize: 22,
              color: textTitleProfile,
              marginTop: "10px",
              marginBottom: "5px",
            }}
          >
            {badgesNamePopup}
          </div>

          <div style={{ textAlign: "left" }}>
            <div
              style={{
                color: textDescProfile,
                fontSize: 14,
                fontWeight: "400",
              }}
            >
              {t("feature.feature_profile.sec_badges.earned_on_badges")}{" "}
              <span style={{ fontWeight: "500", color: textTitleProfile }}>
                {dateBadgesPopup}
              </span>
            </div>
            <div
              style={{
                color: textDescProfile,
                fontSize: 14,
                fontWeight: "400",
              }}
            >
              {t("feature.feature_profile.sec_badges.from_badges")}{" "}
              <span style={{ fontWeight: "500", color: textTitleProfile }}>
                {fromModuleBadgesPopup}
              </span>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        className="modal-certificate"
        open={modalCertificate}
        maskClosable={false}
        transitionName="ant-fade"
        width={"calc(100vh - 32px)"}
        onCancel={() => {
          setModalCertificate(false);
        }}
        keyboard
        centered
        destroyOnClose={true}
        footer={null}
        closeIcon={
          <div
            style={{
              padding: "5px 10px",
              background: colorCloseIconProfile,
              borderRadius: "50%",
              border: "none",
            }}
            id="btn-view-close-certificates-user-profile"
          >
            <CloseOutlined
              style={{ color: textDescProfile, fontSize: "14px" }}
            />
          </div>
        }
        style={{ textAlign: "center" }}
      >
        <div style={{ padding: "60px 32px 24px 32px" }}>
          <div style={{ overflowY: "scroll", overflowX: "hidden" }}>
            {listCertifPopup.length > 0 ? (
              <Swiper
                ref={sliderRef}
                slidesPerView={1}
                spaceBetween={20}
                modules={[Navigation, Pagination]}
                onSlideChange={(e) => onSwiperMove(e)}
                pagination={{
                  clickable: true,
                }}
              >
                {listCertifPopup.map((item, index) => (
                  <SwiperSlide key={index} data-id={index}>
                    <Image
                      width={"100%"}
                      height={"100%"}
                      src={item}
                      fallback={defaultImage}
                      alt="Certificate"
                      preview={false}
                      style={{ borderRadius: "12px", objectFit: "contain" }}
                      id="canvas-image"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <Image
                width={"100%"}
                src={listCertifPopup[0]}
                fallback={defaultImage}
                alt="Certificate"
                preview={false}
                style={{ borderRadius: "12px" }}
                id="canvas-image"
              />
            )}
          </div>
          <div
            style={{
              display: "flex",
              position: "absolute",
              top: "40%",
              width: "100%",
              left: 0,
              justifyContent: "space-between",
            }}
          >
            <div
              onClick={handlePrev}
              style={{
                color: ColorPrimary,
                background: ColorSecondary,
                borderRadius: "8px",
                border: "1px solid " + ColorPrimary,
                width: 32,
                height: 100,
                display: "flex",
                justifyContent: "center",
                zIndex: 5,
                cursor: "pointer",
                marginLeft: 17,
              }}
              id="id-btn-prev-certif-profile"
              className="swiper-button btn-prev-certif-profile hidden"
              name="btn-swiper-prev-certif-profile"
            >
              <LeftOutlined />
            </div>
            <div
              onClick={handleNext}
              style={{
                color: ColorPrimary,
                background: ColorSecondary,
                borderRadius: "8px",
                border: "1px solid " + ColorPrimary,
                width: 32,
                height: 100,
                display: listCertifPopup.length > 1 ? "flex" : "none",
                justifyContent: "center",
                zIndex: 5,
                cursor: "pointer",
                marginRight: 20,
              }}
              id="id-btn-next-certif-profile"
              className="swiper-button btn-next-certif-profile"
              name="btn-swiper-next-certif-profile"
            >
              <RightOutlined />
            </div>
          </div>
          <Button
            className="btn btn-primary"
            icon={<DownloadOutlined size={16} style={{marginRight:8}} />}
            onClick={downloadImageCertif}
            id="btn-download-certificates-user-profile"
            style={{
              color: colorBackgroundTab,
              fontWeight: "500",
              borderRadius: "6px",
              width: "330px",
              height: "48px",
              marginTop: "20px",
            }}
          >
            {t("feature.feature_profile.pop_up.download")}
          </Button>
        </div>
      </Modal>

      <Modal
        className="modal-program"
        open={modalProgram}
        maskClosable={false}
        transitionName="ant-fade"
        width={716}
        onCancel={() => setModalProgram(false)}
        keyboard
        centered
        footer={null}
        style={{ borderRadius: "32px" }}
        closeIcon={
          <div
            style={{
              padding: "5px 10px",
              background: colorCloseIconProfile,
              borderRadius: "50%",
              border: "none",
            }}
            id="btn-overview-close-completed-program-user-profile"
          >
            <CloseOutlined
              style={{ color: textDescProfile, fontSize: "14px" }}
            />
          </div>
        }
      >
        <div style={{ padding: "52px 0 32px 0" }}>
          <div
            style={{
              height: "334px",
              overflowY: "scroll",
              overflowX: "hidden",
              padding: "0 32px 0",
              lineHeight: "1.4",
            }}
          >
            <ProgramDesc
              wraperStyle={null}
              rowImageStyle={{ width: "165px" }}
              thumbnail={
                <Image
                  width={165}
                  height={113}
                  style={{ borderRadius: "8px", objectFit: "cover" }}
                  src={modalProgramItem.thumbnail}
                  preview={false}
                  fallback={defaultImage}
                  alt="Program Thumbnail"
                />
              }
              divRightStyle={{ alignSelf: "center", flex: 1 }}
              pProgramStyle={{
                fontSize: "12px",
                marginBottom: "10px",
                color: textDescProfile,
              }}
              titleJourneyDescStyle={{
                fontSize: "22px",
                fontWeight: "500",
                color: textTitleProfile,
                marginRight: "8px",
              }}
              journeyName={modalProgramItem.name}
              rowBottomFirstStyle={{
                marginTop: "10px",
                display: "flex",
                alignItems: "flex-end",
              }}
              rowBottomSecondStyle={{
                marginTop: "10px",
                marginLeft: "20px",
                display: "flex",
                alignItems: "flex-end",
              }}
              pointImageWidth={16}
              totalPoint={
                parseInt(modalProgramItem.point) < 2 ? (
                  <span
                    style={{
                      color: textTitleProfile,
                      fontWeight: "500",
                      margin: "0 5px",
                      lineHeight: "normal",
                    }}
                  >
                    {modalProgramItem.point}{" "}
                    {t(
                      "feature.feature_profile.sec_popup_completed_program.point_earned",
                    )}
                  </span>
                ) : (
                  <span
                    style={{
                      color: textTitleProfile,
                      fontWeight: "500",
                      margin: "0 5px",
                      lineHeight: "normal",
                    }}
                  >
                    {modalProgramItem.point}{" "}
                    {t(
                      "feature.feature_profile.sec_popup_completed_program.points_earned",
                    )}
                  </span>
                )
              }
              totalCourses={
                parseInt(modalProgramItem.total_course) < 2 ? (
                  <span
                    style={{
                      color: textTitleProfile,
                      fontWeight: "500",
                      margin: "0 5px",
                      lineHeight: "normal",
                    }}
                  >
                    {modalProgramItem.total_course}{" "}
                    {t(
                      "feature.feature_profile.sec_popup_completed_program.course",
                    )}
                  </span>
                ) : (
                  <span
                    style={{
                      color: textTitleProfile,
                      fontWeight: "500",
                      margin: "0 5px",
                      lineHeight: "normal",
                    }}
                  >
                    {modalProgramItem.total_course}{" "}
                    {t(
                      "feature.feature_profile.sec_popup_completed_program.courses",
                    )}
                  </span>
                )
              }
              dividerStyle={{ margin: "20px 0" }}
              desc={
                modalProgramItem.description != " " ? (
                  <div
                    style={{
                      textAlign: "left",
                      lineHeight: "1.4",
                      whiteSpace: "pre-wrap",
                      color: textDescProfile,
                    }}
                  >
                    {modalProgramItem.description}
                  </div>
                ) : (
                  ""
                )
              }
              overDue={""}
            />
          </div>
        </div>
      </Modal>

      <Modal
        className="modal-module-desc"
        open={modalModule}
        maskClosable={false}
        transitionName="ant-fade"
        width={716}
        onCancel={() => setModalModule(false)}
        keyboard
        centered
        footer={null}
        style={{ borderRadius: "32px" }}
        closeIcon={
          <div
            style={{
              padding: "5px 10px",
              background: colorCloseIconProfile,
              borderRadius: "50%",
              border: "none",
            }}
            id="btn-overview-close-additional-learning-members-profile"
          >
            <CloseOutlined
              style={{ color: textDescProfile, fontSize: "14px" }}
            />
          </div>
        }
      >
        <div style={{ padding: "52px 0 32px 0" }}>
          <div
            style={{
              height: "334px",
              overflowY: "scroll",
              overflowX: "hidden",
              padding: "0 32px 0",
              lineHeight: "1.4",
            }}
          >
            <ModalModuleDesc
              wraperStyle={null}
              rowImageStyle={{ width: "165px" }}
              thumbnail={
                <Image
                  width={165}
                  height={113}
                  style={{ borderRadius: "8px", objectFit: "cover" }}
                  src={modalModuleItem.thumbnail}
                  preview={false}
                  fallback={defaultImage}
                  alt="Module Thumbnail"
                />
              }
              divRightStyle={{ alignSelf: "center", flex: 1 }}
              pModuleStyle={{
                fontSize: "12px",
                marginBottom: "10px",
                color: textDescProfile,
              }}
              titleModuleDescStyle={{
                fontSize: "22px",
                fontWeight: "500",
                color: textTitleProfile,
                marginRight: "8px",
              }}
              moduleName={modalModuleItem.module_name}
              rowBottomFirstStyle={{
                marginTop: "10px",
                display: "flex",
                alignItems: "flex-end",
              }}
              rowBottomSecondStyle={{
                marginTop: "10px",
                marginLeft: "20px",
                display: "flex",
                alignItems: "flex-end",
              }}
              pointImageWidth={16}
              totalPoint={
                modalModuleItem.point !== null &&
                modalModuleItem.point !== undefined ? (
                  parseInt(modalModuleItem.point) < 2 ? (
                    <span
                      style={{
                        color: textTitleProfile,
                        fontWeight: "500",
                        margin: "0 5px",
                        lineHeight: "normal",
                      }}
                    >
                      {modalModuleItem.point}{" "}
                      {t("feature.feature_tm.point_earned")}
                    </span>
                  ) : (
                    <span
                      style={{
                        color: textTitleProfile,
                        fontWeight: "500",
                        margin: "0 5px",
                        lineHeight: "normal",
                      }}
                    >
                      {modalModuleItem.point}{" "}
                      {t("feature.feature_tm.points_earned")}
                    </span>
                  )
                ) : (
                  <span
                    style={{
                      color: textTitleProfile,
                      fontWeight: "500",
                      margin: "0 5px",
                      lineHeight: "normal",
                    }}
                  >
                    -
                  </span>
                )
              }
              moduleType={modalModuleItem.module_type}
              dividerStyle={{ margin: "20px 0" }}
              desc={
                modalModuleItem.description != "" ? (
                  <div
                    style={{
                      textAlign: "left",
                      lineHeight: "1.4",
                      whiteSpace: "pre-wrap",
                      color: textDescProfile,
                    }}
                  >
                    {modalModuleItem.description}
                  </div>
                ) : (
                  ""
                )
              }
              overDue={""}
            />
          </div>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default Certificate;
