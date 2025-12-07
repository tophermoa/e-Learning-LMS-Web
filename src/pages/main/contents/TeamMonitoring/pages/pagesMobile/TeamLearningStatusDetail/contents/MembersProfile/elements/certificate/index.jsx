import { useEffect, useState } from "react";
import { ConfigProvider, Modal } from "antd";
import { CloseOutlined } from "@ant-design/icons";

import ProgramDesc from "../../../../../../../../../../../components/ProgramDesc";

import CertificatesSection from "../SectionMobile/Certificates";

// for translate
import { useTranslation } from "react-i18next";

// color config
import {
  textTitleProfile,
  textDescProfile,
  colorCloseIconProfile,
  colorBackgroundTab,
  textSelectedTabs,
  colorTabsIndicator,
  borderBtnFocus,
} from "../../../../../../../../../../../config/constant/color/index";

import BadgesSection from "../SectionMobile/Badges";
import CompletedProgramSection from "../SectionMobile/CompletedProgram";
import AdditionalLearning from "../SectionMobile/AdditionalLearning";

const Certificate = ({
  achievements,
  journey,
  certificate,
  additional,
  pointProgram,
  getPointProgramPopup,
  loadingPointProgram,
  isMobileVersion,
  isScallingVersion,
}) => {
  const { t, i18n } = useTranslation();

  const [modalCertificate, setModalCertificate] = useState(false);
  const [modalProgram, setModalProgram] = useState(false);
  const [modalProgramItem, setModalProgramItem] = useState([]);

  const renderMobileContent = () => {
    return (
      <div>
        <CertificatesSection
          certificate={certificate}
          isMobileVersion={isMobileVersion}
          modalCertificate={modalCertificate}
          setModalCertificate={setModalCertificate}
          isScallingVersion={isScallingVersion}
        />

        <BadgesSection
          achievements={achievements}
          isScallingVersion={isScallingVersion}
        />

        <CompletedProgramSection
          journey={journey}
          isScallingVersion={isScallingVersion}
          getPointProgramPopup={getPointProgramPopup}
          setModalProgramItem={setModalProgramItem}
        />

        <AdditionalLearning
          additional={additional}
          isScallingVersion={isScallingVersion}
          isMobileVersion={isMobileVersion}
        />
      </div>
    );
  };

  useEffect(() => {
    // use useeffect because fetching point Program first before open Modal
    if (loadingPointProgram === false) setModalProgram(!modalProgram);
  }, [loadingPointProgram]);

  return (
    <ConfigProvider
      theme={{
        components: {
          Tabs: {
            inkBarColor: colorTabsIndicator,
            itemSelectedColor: textSelectedTabs,
            itemColor: textDescProfile,
            horizontalItemPadding: "0 12px 14px 12px",
          },
        },
        token: {
          fontFamily: "Roboto",
          colorPrimaryHover: borderBtnFocus,
          colorPrimaryActive: borderBtnFocus,
          borderRadiusLG: "32px",
        },
      }}
    >
      <div
        className="tabs-profile tabs-profile-member"
        style={{
          background: colorBackgroundTab,
          marginTop: 0,
          padding: "3px 16px 24px",
          borderRadius: 0,
          boxShadow: "none",
          lineHeight: "normal",
          textAlign: "left",
          minHeight: isMobileVersion
            ? isScallingVersion
              ? "85vh"
              : "70vh"
            : "auto",
        }}
      >
        {renderMobileContent()}
      </div>

      <Modal
        zIndex={1010}
        className="modal-program"
        open={modalProgram}
        maskClosable={false}
        transitionName="ant-fade"
        width={
          isMobileVersion ? (isScallingVersion ? `${480 * 0.9}px` : "90%") : 716
        }
        // onCancel={() => setModalProgram(false)}
        keyboard
        centered
        footer={null}
        style={{ borderRadius: "32px" }}
        closeIcon={
          isMobileVersion ? (
            <></>
          ) : (
            <div
              style={{
                padding: "5px 10px",
                background: colorCloseIconProfile,
                borderRadius: "50%",
                border: "none",
              }}
              id="btn-overview-close-completed-program-members-profile"
            >
              <CloseOutlined
                style={{ color: textDescProfile, fontSize: "14px" }}
              />
            </div>
          )
        }
      >
        <div style={{ padding: isMobileVersion ? 18 : "52px 0 32px 0" }}>
          <div
            style={{
              height: isMobileVersion ? "auto" : "334px",
              overflowY: "scroll",
              overflowX: "hidden",
              padding: isMobileVersion ? 0 : "0 32px 0",
              lineHeight: "1.4",
            }}
          >
            <ProgramDesc
              noClamp
              onClose={() => setModalProgram(false)}
              buttonText={t("feature.feature_tm.close")}
              withBottomCloseButton
              noArrowBack
              isMobileVersion={isMobileVersion}
              wraperStyle={null}
              rowImageStyle={{
                width: isMobileVersion ? "100%" : "165px",
                marginBottom: isMobileVersion ? 12 : 0,
              }}
              thumbnail={
                modalProgramItem.thumbnail
              }
              customThumbailHeight={238}
              thumbnailStyle={{
                borderRadius: 10,
              }}
              divRightStyle={{
                alignSelf: isMobileVersion ? "normal" : "center",
                flex: 1,
              }}
              pProgramStyle={{
                fontSize: "10px",
                marginBottom: "6px",
                color: textDescProfile,
              }}
              titleJourneyDescStyle={{
                fontSize: "18px",
                fontWeight: "500",
                color: textTitleProfile,
                display: "-webkitBox",
                webkitLineClamp: "2",
                webkitBoxOrient: "vertical",
                overflow: "hidden",
                textOverflow: "ellipsis",
                lineHeight: "21px",
              }}
              journeyName={modalProgramItem.name}
              rowBottomFirstStyle={{
                height: 16,
                display: "flex",
                alignItems: "flex-end",
              }}
              rowBottomSecondStyle={{
                height: 16,
                marginLeft: "20px",
                display: "flex",
                alignItems: "flex-end",
              }}
              pointImageWidth={16}
              totalPoint={
                pointProgram !== null && pointProgram !== undefined ? (
                  parseInt(pointProgram) < 2 ? (
                    <span
                      style={{
                        color: textTitleProfile,
                        fontWeight: "500",
                        margin: "0 5px",
                        lineHeight: "normal",
                      }}
                    >
                      {pointProgram} {t("feature.feature_tm.point_earned")}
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
                      {pointProgram} {t("feature.feature_tm.points_earned")}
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
                    Null {t("feature.feature_tm.point_earned")}
                  </span>
                )
                // <span style={{color: textTitleProfile, fontWeight: '500', margin: '0 5px',lineHeight:"normal"}}>50 Points Earned</span>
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
                    {t("feature.feature_tm.course")}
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
                    {t("feature.feature_tm.courses")}
                  </span>
                )
              }
              dividerStyle={{ margin: "20px 0" }}
              desc={
                modalProgramItem.description != "" &&
                modalProgramItem.description != " " ? (
                  <p
                    style={{
                      fontSize: 14,
                      textAlign: "left",
                      lineHeight: "20px",
                      whiteSpace: "pre-wrap",
                      color: textDescProfile,
                    }}
                  >
                    {modalProgramItem.description}
                  </p>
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
