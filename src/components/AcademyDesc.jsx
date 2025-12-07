import React, { useRef, useState, useEffect } from "react";
import { Row, Image, Divider, Flex, Skeleton, Button } from "antd";
import { RightOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import Learningpoints from "../assets/images/svgs/ic_learningpoints_programdesc.svg";
import Courses from "../assets/images/svgs/ic_courses_programdesc.svg";
import ic_addcollection_contentlibrary from "../assets/images/svgs/ic_addcollection_contentlibrary.svg";
import ic_removecollection_contentlibrary from "../assets/images/svgs/ic_removecollection_contentlibrary.svg";
import { useTranslation } from "react-i18next";
import {
  ColorPrimary,
  colorTextTitleMobile,
  whiteColor,
} from "../config/constant/color/index";

import { useNavigate, useLocation } from "react-router-dom";

const AcademyDesc = ({
  loading,
  wraperStyle,
  rowImageStyle,
  thumbnail,
  divRightStyle,
  pProgramStyle,
  titleJourneyDescStyle,
  journeyName,
  rowBottomFirstStyle,
  rowBottomSecondStyle,
  pointImageWidth,
  totalPoint,
  totalCourses,
  dividerStyle,
  desc,
  overDue,
  flagBtnCollection,
  funcCollection,
  isCollection,
  setOpenModalDetailAcademy,
  isMobileVersion,
}) => {
  const { t, i18n } = useTranslation();

  let navigate = useNavigate();

  const textRef = useRef(null);
  const [isClamped, setIsClamped] = useState(false);

  useEffect(() => {
    if (!loading && textRef.current) {
      const isTextClamped = textRef.current.clientHeight >= 66;
      setIsClamped(isTextClamped);
    }
  }, [textRef, loading]);

  const handleBack = (e) => {
    e.preventDefault();
    navigate("/content-library");
  };

  return (
    <>
      <div style={wraperStyle}>
        <Flex
          style={
            isMobileVersion
              ? { display: "flex", flexDirection: "column" }
              : { position: "relative" }
          }
        >
          <Row
            className={`row-image ${isMobileVersion ? "me-0" : "me-4"}`}
            style={rowImageStyle}
          >
            {loading ? (
              <Skeleton.Avatar
                active
                shape="square"
                style={
                  isMobileVersion
                    ? { width: "99vw", height: "160px" }
                    : { width: "165px", height: "113px", borderRadius: "8px" }
                }
              />
            ) : (
              thumbnail
            )}
            <div
              className="btn-back-mobile"
              style={{
                position: "absolute",
                top: "20px",
                left: "18px",
                cursor: "pointer",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: whiteColor,
                boxShadow: "0px 3px 6px 0px rgba(0, 0, 0, 0.18)",
              }}
              onClick={(e) => handleBack(e)}
            >
              <ArrowLeftOutlined
                style={{
                  color: colorTextTitleMobile,
                  width: "15px",
                  height: "15px",
                }}
              />
            </div>
          </Row>
          <div className="div-right" style={divRightStyle}>
            {loading ? (
              <Skeleton.Input
                active
                size={16}
                style={{ marginBottom: "10px", minWidth: "70px" }}
              />
            ) : (
              <p className="p-program" style={pProgramStyle}>
                <>{t("feature.feature_cl.academy_page.academy")}</>
              </p>
            )}
            <Row>
              {loading ? (
                <Skeleton.Input
                  active
                  size={22}
                  style={{ marginRight: "8px", minWidth: "300px" }}
                />
              ) : (
                <span
                  className="title-journey-desc"
                  style={titleJourneyDescStyle}
                >
                  {journeyName}
                </span>
              )}
            </Row>
            {isMobileVersion ? (
              <div ref={textRef} style={{ marginTop: "12px" }}>
                {loading ? <Skeleton paragraph={{ rows: 10 }} active /> : desc}
              </div>
            ) : null}

            {isMobileVersion && isClamped && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  gap: "10px",
                  justifyContent: "end",
                  color: ColorPrimary,
                  cursor: "pointer",
                  marginTop: "8px",
                }}
                onClick={() => setOpenModalDetailAcademy()}
              >
                {loading ? (
                  <Skeleton.Input
                    active
                    size={20}
                    style={{ minWidth: "80px" }}
                  />
                ) : (
                  <>
                    <span style={{ fontSize: "14px", fontWeight: "500" }}>
                      {t("main.popup.more")}
                    </span>
                    <RightOutlined />
                  </>
                )}
              </div>
            )}
          </div>
          <div
            className="btn-collection"
            style={{
              position: "absolute",
              right: 0,
              display:
                flagBtnCollection !== undefined && flagBtnCollection !== null
                  ? "block"
                  : "none",
            }}
          >
            <Button
              className={
                isCollection
                  ? "btn-remove-collection-content-library mobile"
                  : "btn-add-collection-content-library mobile"
              }
              name={
                isCollection
                  ? "btn-remove-program-collection-content-library"
                  : "btn-add-program-collection-content-library"
              }
              style={{
                borderRadius: "6px",
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: "auto",
                marginLeft: "0",
                width: "177px",
                gap:"4px"
              }}
              onClick={() => funcCollection(isCollection ? "remove" : "add")}
            >
              <div
                style={
                  isMobileVersion
                  ? { marginTop: "-3px",
                      marginRight: "4px" }
                  : {
                      marginRight: 0,
                    }
                }
              >
                <Image
                  preview={false}
                  src={
                    isCollection
                      ? ic_removecollection_contentlibrary
                      : ic_addcollection_contentlibrary
                  }
                />
              </div>
              <span style={{ lineHeight: "normal" }}>
                {isCollection
                  ? t(
                      "feature.feature_cl.main_collection_card.remove_from_collection",
                    )
                  : t("feature.feature_cl.collection_action.add_to_collection")}
              </span>
            </Button>
          </div>
        </Flex>
      </div>
    </>
  );
};

export default AcademyDesc;
