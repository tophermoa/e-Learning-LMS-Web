import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ConfigProvider,
  Row,
  Flex,
  Col,
  Image,
  Card,
  Space,
  Button,
} from "antd";
import { Loader } from "../../../../../../components/Loader";

import i_courses from "../../../../../../assets/images/svgs/ic_courses_programdesc.svg";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import img_emptystate_content_library from "../../../../../../assets/images/svgs/img_emptystate_content_library.svg";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";
import { backgroundCard } from "../../../../../../config/constant/color/index";

import useActions from "./hooks/useActions";
import { act } from "react";

const Library = ({ flagChangeTab, isMobileVersion, mainState }) => {
  const { t, i18n } = useTranslation();

  const { loadingContentLibrary, contentLibData } = useActions(flagChangeTab);
  const location = useLocation();
  const navigate = useNavigate();

  const cardStyle = {
    cardContentLibraryMobile: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      textAlign: "left",
    },
    cardContentLibrary: {
      margin: 0,
      maxWidth: "228px",
      lineHeight: "normal",
      textAlign: "left",
      display: "flex",
      justifyContent: "center",
      flexDirection: "column",
      width: "228px",
    },
  }[isMobileVersion ? "cardContentLibraryMobile" : "cardContentLibrary"];

  const handleProgramClick = (item) => {
    mainState.setUrlBack(location.pathname);
    navigate(`/content-library/academy/${item.id}`, {
      state: { from: location.pathname, tab: flagChangeTab },
    });
  };

  const renderCardMobile = (item, index) => {
    const cardContent = (
      <Card
        key={index}
        bordered={false}
        data-id={index}
        bodyStyle={styles.bodyStyle}
        style={{ width: "100%" }}
      >
        <Row style={cardStyle}>
          <Space
            direction={"horizontal"}
            style={styles.spaceContentLibraryMobile}
          >
            <div style={styles.badgeWrapperMobile}>
              <Image
                preview={false}
                width={"124px"}
                height={"144px"}
                style={styles.imageThumbnailMobile}
                src={item.thumbnail}
                fallback={defaultImage}
                alt="Thumbnail Content Library Mobile"
              />
            </div>
            <Space
              direction="vertical"
              style={styles.spaceTextMobile}
              className="space-text-mobile"
            >
              <div style={{ margin: "auto" }}>
                <div
                  className="title-program-content-library-mobile"
                  style={styles.titleProgramWrapperMobile}
                >
                  <div
                    className="break-dots-second-line"
                    style={styles.titleProgramMobile}
                  >
                    {item.name}
                  </div>
                </div>
                <div
                  className="desc-program break-dots-second-line"
                  style={styles.programDescriptionMobile}
                >
                  {item.note}
                </div>
              </div>
              <Row
                direction="horizontal"
                style={styles.rowCoursesnPercentMobile}
              >
                <Col span={24}>
                  <div style={styles.coursesWrapper}>
                    <Image
                      preview={false}
                      width={16}
                      src={i_courses}
                      alt="icon programs mobile"
                    />
                    <span style={styles.coursesAmount}>
                      {item.total_program > 1 ? (
                        <>
                          {item.total_program}{" "}
                          {t("feature.feature_cl.main_card_cl.programs")}
                        </>
                      ) : (
                        <>
                          {item.total_program}{" "}
                          {t("feature.feature_cl.main_card_cl.program")}
                        </>
                      )}
                    </span>
                  </div>
                </Col>
              </Row>
            </Space>
          </Space>
        </Row>
      </Card>
    );

    return (
      <div
        onClick={() => handleProgramClick(item)}
        data-index={index}
        key={index}
        style={{ width: "100%" }}
      >
        {cardContent}
      </div>
    );
  };

  return (
    <div style={isMobileVersion ? styles.allWrapperMobile : styles.allWrapper}>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Roboto",
            colorPrimaryHover: backgroundCard,
            colorPrimaryActive: backgroundCard,
          },
        }}
      >
        <Row className="row-tab-content-library">
          {loadingContentLibrary ? (
            <Loader />
          ) : (
            <Flex
              className="h-100 w-100"
              wrap="wrap"
              style={isMobileVersion ? styles.gapFlexMobile : styles.gapFlex}
            >
              {contentLibData && contentLibData.length > 0 ? (
                contentLibData.map((item, index) =>
                  isMobileVersion ? (
                    renderCardMobile(item, index)
                  ) : (
                    <Card
                      key={index}
                      bordered={false}
                      data-id={index}
                      bodyStyle={styles.bodyStyle}
                    >
                      <Row style={cardStyle}>
                        <Space
                          direction="vertical"
                          style={styles.borderradius0}
                        >
                          <div style={styles.badgeWrapper}>
                            <Image
                              preview={false}
                              width={228}
                              height={156}
                              style={styles.imageThumbnail}
                              src={item.thumbnail}
                              fallback={defaultImage}
                              alt="Thumbnail Content Library"
                            />
                          </div>
                          <Space direction="vertical" style={styles.spaceStyle}>
                            <div
                              className="title-program-content-library"
                              style={styles.titleProgramWrapper}
                            >
                              <div
                                className="center-vertically-and-horizontally break-dots-second-line"
                                style={styles.titleProgram}
                              >
                                {item.name}
                                {/* Journey Begins, Forward Your Experience (TKAD) Batch 2 BK 2022 */}
                              </div>
                            </div>
                            <div
                              className="desc-program-content-library break-dots-second-line"
                              style={styles.programDescription}
                            >
                              {item.note}
                              {/* Miliki kompetensi Pengelolaan Transfer Dana dengan mempelajari program ini dan dapatkan sertifikatmu! */}
                            </div>
                            <div>
                              <Row
                                direction="horizontal"
                                style={styles.rowCoursesnPercent}
                              >
                                <Col span={12}>
                                  <div style={styles.coursesWrapper}>
                                    <Image
                                      preview={false}
                                      width={16}
                                      src={i_courses}
                                      alt="icon programs"
                                    />
                                    <span style={styles.coursesAmount}>
                                      {item.total_program > 1 ? (
                                        <>
                                          {item.total_program}{" "}
                                          {t(
                                            "feature.feature_cl.main_card_cl.programs",
                                          )}
                                        </>
                                      ) : (
                                        <>
                                          {item.total_program}{" "}
                                          {t(
                                            "feature.feature_cl.main_card_cl.program",
                                          )}
                                        </>
                                      )}
                                    </span>
                                  </div>
                                </Col>
                              </Row>
                            </div>
                            <div>
                              <Link
                                to={`/content-library/academy/${item.id}`}
                                data-index={index}
                                name={"btn-enter-library"}
                              >
                                <Button
                                  className={"btn-enter-library"}
                                  block
                                  style={styles.btnEnter}
                                >
                                  {t("feature.feature_cl.main_card_cl.enter")}
                                </Button>
                              </Link>
                            </div>
                          </Space>
                        </Space>
                      </Row>
                    </Card>
                  ),
                )
              ) : isMobileVersion ? (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    textAlign: "center",
                    transform: "translate(-50%, -50%)",
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <Image
                    preview={false}
                    width={100}
                    src={img_emptystate_content_library}
                    alt="no content available yet"
                  />
                  <span style={styles.noContentMobile}>
                    {t(
                      "feature.feature_cl.empty_state_cl.no_content_available_yet",
                    )}
                  </span>
                </div>
              ) : (
                <span style={styles.noContent}>
                  {t(
                    "feature.feature_cl.empty_state_cl.no_content_available_yet",
                  )}
                </span>
              )}
            </Flex>
          )}
        </Row>
      </ConfigProvider>
    </div>
  );
};

export default Library;
