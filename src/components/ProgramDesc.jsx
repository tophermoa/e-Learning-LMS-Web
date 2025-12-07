import React, { useRef, useState, useEffect } from "react";
import { Row, Image, Divider, Flex, Skeleton, Button } from "antd";
import { RightOutlined, ArrowLeftOutlined } from "@ant-design/icons";

import Learningpoints from "../assets/images/svgs/ic_learningpoints_programdesc.svg";
import Courses from "../assets/images/svgs/ic_courses_programdesc.svg";
import ic_addcollection_contentlibrary from "../assets/images/svgs/ic_addcollection_contentlibrary.svg";
import ic_removecollection_contentlibrary from "../assets/images/svgs/ic_removecollection_contentlibrary.svg";
import defaultImage from "../assets/images/png/general/img_thumb_default.png";
// for translate
import { useTranslation } from "react-i18next";

import {
  ColorPrimary,
  colorTextTitleMobile,
  whiteColor,
} from "../config/constant/color/index";

import { useNavigate, useLocation } from "react-router-dom";

const ProgramDesc = ({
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
  setOpenModalDetailJourney,
  isMobileVersion,
  mainState,
  pageBack,
  isCollectionLoading = false,
  noArrowBack,
  withBottomCloseButton = false,
  onClose,
  withoutMoreButton = false,
  buttonText,
  customThumbailWidth,
  customThumbailHeight,
  thumbnailStyle = {},
  noClamp = false,
}) => {
  const { t, i18n } = useTranslation();

  let navigate = useNavigate();
  let location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const hasParamFromHome = queryParams.has("from");
  const fromHome = queryParams.get("from");

  const textRef = useRef(null);
  const [isClamped, setIsClamped] = useState(false);

  useEffect(() => {
    if (noClamp) {
      setIsClamped(false);
    } else if (!loading && !noClamp && textRef.current) {
      const isTextClamped = textRef.current.clientHeight >= 66;
      setIsClamped(isTextClamped);
    }
  }, [textRef, loading]);

  const handleBack = (e) => {
    e.preventDefault();
    if (pageBack === "home") {
      navigate("/home");
    } else if (hasParamFromHome && fromHome === "home") {
      navigate("/home");
    } else if (location?.state?.from) {
      navigate(location?.state?.from, {
        state: { tab: location?.state?.tab || "" },
      });
    } else if (pageBack) {
      navigate(`${pageBack}`, { state: { tab: location?.state?.tab || "" } });
    } else {
      navigate("/home");
    }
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
              // thumbnail
              <Image
                width={
                  isMobileVersion
                    ? customThumbailWidth
                      ? customThumbailWidth
                      : "100%"
                    : 165
                }
                height={
                  isMobileVersion
                    ? customThumbailHeight
                      ? customThumbailHeight
                      : 160
                    : 113
                }
                style={
                  isMobileVersion
                    ? { objectFit: "cover", height: "100%", ...thumbnailStyle }
                    : {
                        borderRadius: "8px",
                        objectFit: "cover",
                        ...thumbnailStyle,
                      }
                }
                src={thumbnail}
                preview={false}
                fallback={defaultImage}
                alt={
                  isMobileVersion
                    ? "Program Thumbnail Mobile"
                    : "Program Thumbnail"
                }
              />
            )}
            {isMobileVersion && !noArrowBack && (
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
            )}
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
                {t("feature.feature_mylj.main_content.program")}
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

              {!isMobileVersion && overDue !== undefined ? overDue : null}
            </Row>
            {isMobileVersion ? (
              <div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "10px",
                    justifyContent: "start",
                    margin: "8px 0 10px 0",
                    alignItems: "center",
                  }}
                >
                  {overDue !== undefined ? overDue : null}

                  {loading ? (
                    <Skeleton.Input
                      active
                      size={20}
                      style={{ marginTop: "15px", minWidth: "250px" }}
                    />
                  ) : (
                    <>
                      {totalCourses !== undefined && totalCourses !== null ? (
                        <Row className="row-bottom" style={rowBottomFirstStyle}>
                          <Image
                            width={pointImageWidth}
                            src={Courses}
                            preview={false}
                          />
                          {totalCourses !== undefined ? totalCourses : null}
                        </Row>
                      ) : null}
                      <Row className="row-bottom" style={rowBottomSecondStyle}>
                        <Image
                          width={pointImageWidth}
                          src={Learningpoints}
                          preview={false}
                        />
                        {totalPoint !== undefined ? totalPoint : null}
                      </Row>
                    </>
                  )}
                </div>
                <div
                  ref={textRef}
                  style={{ maxHeight: 165, overflowY: "auto" }}
                >
                  {loading ? (
                    <Skeleton paragraph={{ rows: 10 }} active />
                  ) : (
                    desc
                  )}
                </div>
              </div>
            ) : null}
            {!isMobileVersion && (
              <Row>
                {loading ? (
                  <Skeleton.Input
                    active
                    size={20}
                    style={{ marginTop: "15px", minWidth: "250px" }}
                  />
                ) : (
                  <>
                    {totalCourses !== undefined && totalCourses !== null ? (
                      <Row className="row-bottom" style={rowBottomFirstStyle}>
                        <Image
                          width={pointImageWidth}
                          src={Courses}
                          preview={false}
                        />
                        {totalCourses !== undefined ? totalCourses : null}
                      </Row>
                    ) : null}
                    <Row className="row-bottom" style={rowBottomSecondStyle}>
                      <Image
                        width={pointImageWidth}
                        src={Learningpoints}
                        preview={false}
                      />
                      {totalPoint !== undefined ? totalPoint : null}
                    </Row>
                  </>
                )}
              </Row>
            )}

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
                  width: "fit-content",
                  alignSelf: "end",
                }}
                onClick={() => setOpenModalDetailJourney()}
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
              right: isMobileVersion ? 12 : 0,
              top: isMobileVersion ? "20px" : "0",
              display:
                flagBtnCollection !== undefined && flagBtnCollection !== null
                  ? "block"
                  : "none",
            }}
          >
            {loading ? (
              <Skeleton.Button
                active
                style={{
                  width: "140px",
                  height: "32px",
                  borderRadius: "6px",
                }}
              />
            ) : (
              <Button
                className={
                  isCollection
                    ? `btn-remove-collection-content-library ${
                        isMobileVersion ? "mobile" : ""
                      }`
                    : `btn-add-collection-content-library ${
                        isMobileVersion ? "mobile" : ""
                      }`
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
                  width: isMobileVersion ? "100%" : "177px",
                  gap: "4px",
                }}
                onClick={() => funcCollection(isCollection ? "remove" : "add")}
                loading={isCollectionLoading}
              >
                <div
                  style={
                    isMobileVersion
                      ? { marginTop: "-3px" }
                      : {
                          marginRight: 0,
                        }
                  }
                  className={
                    isMobileVersion
                      ? "btn-collection-icon-mobile"
                      : "btn-collection-icon"
                  }
                >
                  <Image
                    preview={false}
                    src={
                      isCollection
                        ? ic_removecollection_contentlibrary
                        : ic_addcollection_contentlibrary
                    }
                    style={isMobileVersion && { width: "16px", height: "16px" }}
                  />
                </div>
                <span style={{ lineHeight: "normal" }}>
                  {isCollection
                    ? t(
                        "feature.feature_cl.main_collection_card.remove_from_collection",
                      )
                    : t(
                        "feature.feature_cl.collection_action.add_to_collection",
                      )}
                </span>
              </Button>
            )}
          </div>

          {isMobileVersion && withBottomCloseButton && (
            <Button
              style={{
                background: ColorPrimary,
                color: "#FFFFFF",
                borderColor: "unset",
                width: "100%",
                padding: 12,
                height: "auto",
                marginTop: 24,
                lineHeight: "16px",
                fontWeight: "500",
              }}
              onClick={onClose}
            >
              {buttonText}
            </Button>
          )}
        </Flex>
        {!isMobileVersion && <Divider style={dividerStyle} />}

        {!isMobileVersion &&
          (loading ? <Skeleton paragraph={{ rows: 10 }} active /> : desc)}
      </div>
    </>
  );
};

export default ProgramDesc;
