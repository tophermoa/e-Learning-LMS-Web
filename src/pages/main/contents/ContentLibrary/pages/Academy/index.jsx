import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  ConfigProvider,
  Row,
  Flex,
  Col,
  Image,
  Card,
  Space,
  Button,
  Divider,
  Skeleton,
} from "antd";
import { RightOutlined, ArrowLeftOutlined } from "@ant-design/icons";

import i_courses from "../../../../../../assets/images/svgs/ic_courses_programdesc.svg";
import { Loader } from "../../../../../../components/Loader";
import AcademyDesc from "../../../../../../components/AcademyDesc";

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";

import ModalDetailAcademyMobile from "./modal/ModalDetailAcademyMobile";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";
import {
  ColorPrimary,
  backgroundCard,
  colorTextTitleMobile,
  whiteColor,
} from "../../../../../../config/constant/color/index";

import useActions from "./hooks/useActions";

const Academy = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const [decs, setDesc] = useState("");
  const [isOpenModalDetailAcademy, _setOpenModalDetailAcademy] = useState("");

  let location = useLocation();
  let navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const hasParamFromHome = queryParams.has("from");
  const fromHome = queryParams.get("from");

  const {
    loadingListProgramAcademy,
    loadingCLibrary,
    listProgramAcademyData,
    cLibrary,
  } = useActions(location);

  const cardStyle = {
    margin: 0,
    maxWidth: "228px",
    lineHeight: "normal",
    textAlign: "left",
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    width: "228px",
  };

  const convertEnter = (desc) => {
    const replacer = desc.replace(/(?:\r\n|\r|\n)/g, "\n");

    setDesc(replacer);
  };

  useEffect(() => {
    if (loadingCLibrary === false) convertEnter(cLibrary.note);
  }, [loadingCLibrary]);

  const setOpenModalDetailAcademy = () => {
    _setOpenModalDetailAcademy(!isOpenModalDetailAcademy);
  };

  const cardStyleProgram = {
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

  const handleProgramClick = (id, item) => {
    navigate(`/content-library/academy/${id}/journey/${item.id}`, {
      state: { from: location.pathname },
    });
  };

  const renderCardProgramMobile = (item, index) => {
    const cardContent = (
      <Card
        key={index}
        bordered={false}
        data-id={index}
        bodyStyle={styles.bodyStyle}
        style={{ width: "100%" }}
      >
        <Row style={cardStyleProgram}>
          <Space
            direction={"horizontal"}
            style={styles.spaceContentLibraryMobile}
          >
            <div style={styles.badgeWrapperMobile}>
              <Image
                preview={false}
                width={"108.95px"}
                height={"126px"}
                style={styles.imageThumbnailMobileProgram}
                src={item.thumbnail}
                fallback={defaultImage}
                alt="Thumbnail Content Library List Program Mobile"
              />
            </div>
            <Space direction="vertical" style={styles.spaceTextMobile}>
              <div style={{ margin: "auto" }}>
                <div
                  className="title-program-content-library-mobile"
                  style={styles.titleProgramWrapperMobile}
                >
                  <div
                    className={
                      isMobileVersion
                        ? "break-dots-second-line"
                        : "center-vertically-and-horizontally break-dots-second-line"
                    }
                    style={styles.titleProgramMobile}
                  >
                    {item.name}
                  </div>
                </div>
                <div
                  className="desc-program break-dots-second-line"
                  style={styles.programDescriptionMobile}
                >
                  {item.description}
                </div>
              </div>
              <div>
                <Row
                  direction="horizontal"
                  style={styles.rowCoursesnPercentMobile}
                >
                  <Col span={12}>
                    <div style={styles.coursesWrapper}>
                      <Image
                        preview={false}
                        width={16}
                        src={i_courses}
                        alt="icon programs mobile"
                      />
                      <span style={styles.coursesAmount}>
                        {item.total_course > 1 ? (
                          <>
                            {item.total_course}{" "}
                            {t("feature.feature_cl.academy_page.courses")}
                          </>
                        ) : (
                          <>
                            {item.total_course}{" "}
                            {t("feature.feature_cl.academy_page.course")}
                          </>
                        )}
                      </span>
                    </div>
                  </Col>
                </Row>
              </div>
            </Space>
          </Space>
        </Row>
      </Card>
    );

    return (
      <div
        data-index={index}
        key={index}
        style={{ width: "100%" }}
        onClick={() => handleProgramClick(cLibrary.id, item)}
      >
        {cardContent}
      </div>
    );
  };

  return (
    <div style={isMobileVersion ? styles.wrapperMobile : styles.wrapper}>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Roboto",
            colorPrimaryHover: backgroundCard,
            colorPrimaryActive: backgroundCard,
          },
        }}
      >
        {isMobileVersion && !loadingCLibrary ? (
          <AcademyDesc
            loading={loadingCLibrary}
            wraperStyle={styles.wrapperStyleMobile}
            rowImageStyle={styles.rowImageStyleMobile}
            thumbnail={
              <Image
                width={"100%"}
                height={160}
                style={styles.imageThumbnailMobile}
                src={cLibrary.thumbnail}
                preview={false}
                fallback={defaultImage}
                alt={"Thumbnail Content Library Academy Mobile"}
              />
            }
            divRightStyle={styles.divRightStyleMobile}
            pProgramStyle={styles.pProgramStyleMobile}
            titleJourneyDescStyle={styles.titleJourneyDescStyleMobile}
            journeyName={cLibrary.name}
            rowBottomFirstStyle={null}
            rowBottomSecondStyle={styles.rowBottomSecondStyleMobile}
            pointImageWidth={null}
            totalPoint={""}
            totalCourses={null}
            dividerStyle={styles.dividerStyle}
            desc={
              cLibrary.note != " " ? (
                <div style={styles.journeyDescMobile}>{cLibrary.note}</div>
              ) : (
                " "
              )
            }
            overDue={""}
            setOpenModalDetailAcademy={setOpenModalDetailAcademy}
            isMobileVersion={isMobileVersion}
          />
        ) : (
          <Row style={isMobileVersion ? styles.wrapperMobile : {padding:0}}>
            <Col span={20}>
              <div style={styles.academyWrap}>
                <div style={styles.titleAcademyWrap}>
                  {loadingCLibrary ? (
                    <Skeleton.Input active size={16} style={styles.skel1} />
                  ) : (
                    <>{t("feature.feature_cl.academy_page.academy")}</>
                  )}
                </div>
                <div
                  className="academy-title-content-library"
                  style={styles.academyTitleContent}
                >
                  {loadingCLibrary ? (
                    <Skeleton.Input active size={16} style={styles.skel2} />
                  ) : (
                    <>{cLibrary.name}</>
                  )}
                </div>
                <div
                  className="academy-description-content-library"
                  style={styles.academyDescContent}
                >
                  {loadingCLibrary ? (
                    <Skeleton paragraph={{ rows: 2 }} active />
                  ) : cLibrary.note == " " || cLibrary.note == "" ? (
                    <>-</>
                  ) : (
                    <>{decs}</>
                  )}
                </div>
              </div>
            </Col>
            <Col span={4} style={styles.textalignright}>
              {loadingCLibrary ? (
                <Skeleton.Avatar active shape="square" style={styles.skel3} />
              ) : (
                <Image
                  preview={false}
                  width={174}
                  height={119}
                  style={styles.imgThumbnail}
                  src={cLibrary.thumbnail}
                  fallback={defaultImage}
                  alt="Thumbnail Content Library"
                />
              )}
            </Col>
          </Row>
        )}

        {!isMobileVersion && <Divider />}
        <Row
          className="row-list-program-academy"
          style={isMobileVersion && styles.wrapperListProgramMobile}
        >
          {loadingCLibrary ? (
            <Skeleton paragraph={{ rows: 1 }} active />
          ) : (
            <span
              style={{
                height: "100%",
                lineHeight: "normal",
                marginBottom: "18px",
                fontSize: "16px",
                fontWeight: 500,
                color: colorTextTitleMobile,
                letterSpacing: "0",
              }}
            >
              {cLibrary && cLibrary?.total_program > 1
                ? `${cLibrary?.total_program} Programs`
                : `${cLibrary?.total_program} Program`}
            </span>
          )}

          {loadingListProgramAcademy ? (
            <Loader />
          ) : (
            <Flex className="h-100 w-100" wrap="wrap" gap="middle">
              {listProgramAcademyData &&
                listProgramAcademyData.map((item, index) =>
                  isMobileVersion ? (
                    renderCardProgramMobile(item, index)
                  ) : (
                    <Card
                      key={index}
                      bordered={false}
                      data-id={index}
                      bodyStyle={styles.bodyStyleCard}
                    >
                      <Row style={cardStyle}>
                        <Space
                          direction="vertical"
                          style={styles.borderRadius0}
                        >
                          <div style={styles.badgeWrapper}>
                            <Image
                              preview={false}
                              width={228}
                              height={156}
                              style={styles.imageThumbnail}
                              src={item.thumbnail}
                              fallback={defaultImage}
                              alt="Thumbnail List Program Academy"
                            />
                          </div>
                          <Space direction="vertical" style={styles.spaceStyle}>
                            <div
                              className="title-program-list-program-academy"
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
                              className="desc-program-list-program-academy break-dots-second-line"
                              style={styles.programDescription}
                            >
                              {item.description}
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
                                      {item.total_course > 1 ? (
                                        <>
                                          {item.total_course}{" "}
                                          {t(
                                            "feature.feature_cl.academy_page.courses",
                                          )}
                                        </>
                                      ) : (
                                        <>
                                          {item.total_course}{" "}
                                          {t(
                                            "feature.feature_cl.academy_page.course",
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
                                to={`/content-library/academy/${cLibrary.id}/journey/${item.id}`}
                                data-index={index}
                                name={"btn-enter-list-program-academy"}
                              >
                                <Button
                                  className={"btn-enter-list-program-academy"}
                                  block
                                  style={styles.btnEnter}
                                >
                                  {t("feature.feature_cl.academy_page.enter")}
                                </Button>
                              </Link>
                            </div>
                          </Space>
                        </Space>
                      </Row>
                    </Card>
                  ),
                )}
            </Flex>
          )}
        </Row>

        {cLibrary && (
          <ModalDetailAcademyMobile
            isOpen={isOpenModalDetailAcademy}
            onClose={setOpenModalDetailAcademy}
            data={cLibrary}
          />
        )}
      </ConfigProvider>
    </div>
  );
};

export default Academy;
