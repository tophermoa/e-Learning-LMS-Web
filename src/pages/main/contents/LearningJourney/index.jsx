import React, { useState, useEffect } from "react";
import {
  ConfigProvider,
  Col,
  Row,
  Card,
  Space,
  Button,
  Flex,
  Radio,
  Image,
} from "antd";
import { Link, useLocation } from "react-router-dom";
import { WarningFilled } from "@ant-design/icons";
import moment from "moment";
import { Loader } from "../../../../components/Loader";
import HomeTitle from "../../../../components/HomeTitle/index";
import useActions from "./hooks/useActions";

import i_courses from "../../../../assets/images/svgs/ic_courses_programdesc.svg";

import defaultImage from "../../../../assets/images/png/general/img_thumb_default.png";
import { useOutletContext } from "react-router-dom";

// for translate
import { useTranslation } from "react-i18next";

// color config
import {
  ColorPrimary,
  ColorSecondary,
  ColorTertiari,
  ColorDisabled,
  textDescMyLearningJourney,
} from "../../../../config/constant/color/index";

// import styles
import styles from "./styles";
// import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";

import SearchMobileLearningJourney from "./lib/SearchMobileLearningJourney";

const LearningJourney = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const [
    loading,
    userData,
    totalJourney,
    totalJourneyCompleted,
    allJourneyData,
    listJourney,
    listCourse,
    mainState,
  ] = useOutletContext();
  const { loadingMyL, catJourney, filterCategory, filterState } = useActions(
    loading,
    listJourney,
  );

  // const screens = useBreakpoint();
  // const isMobileVersion = screens.xs;

  const [renderPageSearch, setRenderPageSearch] = useState(false);
  const [loadingRender, setLoadingRender] = useState(false);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.has("search");

  const HomeTitleText = t("feature.feature_mylj.anchor.my_learning_journey");

  const checkButtonStyle = (is_new, is_completed) => {
    return {
      bg:
        is_new === 0 && is_completed === 1
          ? ColorTertiari
          : is_new === 1 && is_completed === 0
          ? ColorSecondary
          : ColorPrimary,
      color: is_new === 1 && is_completed === 0 ? ColorPrimary : "#FFFFFF",
      borderColor:
        is_new === 1 && is_completed === 0
          ? ColorPrimary
          : is_completed === 1
          ? "unset"
          : ColorPrimary,
      text:
        is_new === 0 && is_completed === 1
          ? t("feature.feature_mylj.anchor.restart")
          : is_new === 1 && is_completed === 0
          ? t("feature.feature_mylj.anchor.start")
          : t("feature.feature_mylj.anchor.continue"),
    };
  };

  const countCompletednTotal = (idJourney) => {
    // initiate count
    let c_completed = 0;
    let c_total_course = 0;

    // find journey that has same id with idJourney from listAllData Main
    const selectedJourney = allJourneyData.find(
      (dataJourney) => idJourney === parseInt(dataJourney.id),
    );

    // counting all completed and total
    selectedJourney.course.map((course) => {
      if (course.is_completed === 1) c_completed++;
      c_total_course++;
    });

    return {
      courseCompleted: c_completed,
      totalCourse: c_total_course,
    };
  };

  const generateButtonName = (is_new, is_completed) => {
    return is_new === 0 && is_completed === 1
      ? "btn-restart-my-learning-journey"
      : is_new === 1 && is_completed === 0
      ? "btn-start-my-learning-journey"
      : "btn-continue-my-learning-journey";
  };

  const countCompletedModule = (idJourney) => {
    // find journey that has same id with idJourney from listAllData Main
    const selectedJourney = allJourneyData.find(
      (dataJourney) => idJourney === parseInt(dataJourney.id),
    );

    return {
      moduleCompleted: selectedJourney.module_completed,
      totalModules: selectedJourney.total_module,
    };
  };

  const checkProgressCompleteCourse = (id) => {
    let datacomplete = countCompletedModule(id); // get course completed and total course first

    return Math.round(
      (parseInt(datacomplete.moduleCompleted) /
        parseInt(datacomplete.totalModules)) *
        100,
    );
  };

  const checkProgressCompletedColor = (id) => {
    let datacomplete = countCompletedModule(id); // get course completed and total course first

    if (
      parseInt(datacomplete.moduleCompleted) >=
      parseInt(datacomplete.totalModules)
    )
      return ColorTertiari;

    return null;
  };

  const countTotalCourse = (id) => {
    let datacomplete = countCompletednTotal(id); // get course completed and total course first

    return datacomplete.totalCourse;
  };

  const cardStyle = {
    cardLearningJourneyMobile: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      textAlign: "left",
    },
    cardLearningJourney: {
      margin: 0,
      maxWidth: "228px",
      lineHeight: "normal",
      textAlign: "left",
      display: "flex",
      justifyContent: "center",
      flexDirection: "column",
      width: "228px",
    },
  }[isMobileVersion ? "cardLearningJourneyMobile" : "cardLearningJourney"];

  const radioData = [
    {
      key: 1,
      text: t("feature.feature_mylj.anchor.all"),
      id: "radio-btn-all-my-learning-journey",
      value: "all",
    },
    {
      key: 2,
      text: t("feature.feature_mylj.anchor.ongoing"),
      id: "radio-btn-on-going-my-learning-journey",
      value: "ongoing",
    },
    {
      key: 3,
      text: t("feature.feature_mylj.anchor.new"),
      id: "radio-btn-new-my-learning-journey",
      value: "new",
    },
    {
      key: 4,
      text: t("feature.feature_mylj.anchor.completed"),
      id: "radio-btn-finish-my-learning-journey",
      value: "finish",
    },
  ];

  const emptyState = () => {
    let text;
    if (filterState === "ongoing") text = "You have no ongoing programs.";
    if (filterState === "new") text = "You have no new programs.";
    if (filterState === "finish")
      text = "You have not completed any program yet.";
    if (filterState === "") text = "";

    return (
      <span
        style={isMobileVersion ? styles.emptyStateMobile : styles.emptyState}
      >
        {text}
      </span>
    );
  };

  useEffect(() => {
    // refetch list journey after play module
    if (mainState.reFetchJourney === true) mainState.setTrigerFetch(true);
  }, []);

  useEffect(() => {
    if (searchQuery) {
      setRenderPageSearch(true);
    } else {
      setRenderPageSearch(false);
    }
    setLoadingRender(true);
    const timer = setTimeout(() => {
      setLoadingRender(false);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const renderCard = (item, index) => {
    const cardContent = (
      <Card
        key={index}
        bordered={false}
        data-id={index}
        bodyStyle={styles.cardLearningJourney}
        style={{ width: isMobileVersion && "100%" }}
      >
        <Row style={cardStyle}>
          <Space
            direction={isMobileVersion ? "horizontal" : "vertical"}
            style={
              isMobileVersion
                ? styles.spaceLearningJourneyMobile
                : styles.spaceLearningJourney
            }
            className={isMobileVersion && "space-learning-journey"}
          >
            <div
              style={
                isMobileVersion
                  ? styles.badgeWrapperMobile
                  : styles.badgeWrapper
              }
            >
              <div
                style={{
                  display:
                    item.days_left && item.is_completed !== 1
                      ? "block"
                      : "none",
                }}
              >
                <div
                  style={
                    isMobileVersion
                      ? styles.deadlineBadgeWrapperMobile
                      : styles.deadlineBadgeWrapper
                  }
                >
                  <WarningFilled style={styles.warningIcon} />
                  &nbsp;
                  {item.days_left ? (
                    item.days_left !== "overdue" ? (
                      item.days_left > 1 ? (
                        <>
                          {item.days_left}{" "}
                          {t("feature.feature_mylj.anchor.days_left")}
                        </>
                      ) : (
                        <>{item.days_left} Day left</>
                      )
                    ) : (
                      <>{t("feature.feature_mylj.anchor.overdue")}</>
                    )
                  ) : null}
                </div>
              </div>
              <Image
                preview={false}
                width={isMobileVersion ? "108.95px" : 228}
                height={isMobileVersion ? "128px" : 156}
                style={
                  isMobileVersion
                    ? styles.imageThumbnailMobile
                    : styles.imageThumbnail
                }
                src={item.thumbnail}
                fallback={defaultImage}
                alt="My learning journey"
              />
              <div style={{ display: item.badge_new ? "block" : "none" }}>
                <div
                  style={
                    isMobileVersion
                      ? styles.newBadgeWrapperMobile
                      : styles.newBadgeWrapper
                  }
                >
                  {t("feature.feature_mylj.anchor.new")}
                </div>
              </div>
            </div>
            <Space
              direction="vertical"
              style={
                isMobileVersion ? styles.spaceTextMobile : styles.spaceText
              }
            >
              <div className="title-program" style={styles.titleProgramWrapper}>
                <div
                  className={
                    isMobileVersion
                      ? "break-dots-second-line"
                      : "center-vertically-and-horizontally break-dots-second-line"
                  }
                  style={
                    isMobileVersion
                      ? styles.titleProgramMobile
                      : styles.titleProgram
                  }
                >
                  {item.name}
                </div>
              </div>
              <div
                className="desc-program break-dots-second-line"
                // style={styles.programDescription}
                style={{
                  fontSize: "12px",
                  height: "32px",
                  lineHeight: "1.4",
                  color: textDescMyLearningJourney,
                  textAlign: "left",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  maxWidth: isMobileVersion ? "100%" : "200px",
                }}
              >
                {item.description}
              </div>
              <div>
                <Row
                  direction="horizontal"
                  style={
                    isMobileVersion
                      ? styles.rowCoursesnPercentMobile
                      : styles.rowCoursesnPercent
                  }
                >
                  <Col span={12}>
                    <div style={styles.coursesWrapper}>
                      <Image
                        preview={false}
                        width={16}
                        src={i_courses}
                        alt="icon courses"
                      />
                      <span style={styles.coursesAmount}>
                        {countTotalCourse(item.id) > 1 ? (
                          <>
                            {countTotalCourse(item.id)}{" "}
                            {t("feature.feature_mylj.anchor.courses")}
                          </>
                        ) : (
                          <>
                            {countTotalCourse(item.id)}{" "}
                            {t("feature.feature_mylj.anchor.course")}
                          </>
                        )}
                      </span>
                    </div>
                  </Col>
                  <Col
                    span={12}
                    className="primary-bg-color"
                    style={styles.percentAmountWrapper}
                  >
                    {item.is_new !== 1 && (
                      <span
                        style={{
                          color: isMobileVersion
                            ? checkProgressCompleteCourse(item.id) === 0
                              ? ColorDisabled
                              : checkProgressCompletedColor(item.id)
                            : checkProgressCompletedColor(item.id),
                        }}
                      >
                        {checkProgressCompleteCourse(item.id)}%{" "}
                        {t("feature.feature_mylj.anchor.completed_label")}
                      </span>
                    )}
                  </Col>
                </Row>
              </div>
              {!isMobileVersion && (
                <div>
                  <Link
                    to={`/my-learning-journey/journey/${item.id}`}
                    data-index={index}
                    name={generateButtonName(item.is_new, item.is_completed)}
                  >
                    <Button
                      className={generateButtonName(
                        item.is_new,
                        item.is_completed,
                      )}
                      block
                      style={{
                        background: checkButtonStyle(
                          item.is_new,
                          item.is_completed,
                        ).bg,
                        color: checkButtonStyle(item.is_new, item.is_completed)
                          .color,
                        borderColor: checkButtonStyle(
                          item.is_new,
                          item.is_completed,
                        ).borderColor,
                        borderRadius: "8px",
                        fontSize: "12px",
                        height: "29px",
                      }}
                    >
                      {checkButtonStyle(item.is_new, item.is_completed).text}
                    </Button>
                  </Link>
                </div>
              )}
            </Space>
          </Space>
        </Row>
      </Card>
    );

    if (isMobileVersion) {
      return (
        <Link
          to={`/my-learning-journey/journey/${item.id}`}
          data-index={index}
          key={index}
          style={{ width: "100%" }}
        >
          {cardContent}
        </Link>
      );
    }

    return cardContent;
  };

  return (
    <div
      style={
        isMobileVersion ? styles.contentWrapperMobile : styles.contentWrapper
      }
    >
      <ConfigProvider
        theme={{
          components: {
            Radio: {
              buttonCheckedBg: ColorPrimary,
              radioSize: 24,
              buttonColor: ColorPrimary,
            },
          },
          token: {
            fontFamily: "Roboto",
            colorPrimaryHover: "#FFFFFF",
            colorPrimaryActive: "#FFFFFF",
          },
        }}
      >
        {isMobileVersion ? (
          renderPageSearch ? (
            loadingRender && <Loader />
          ) : (
            <>
              <Row align={"top"} style={styles.rowHeader}>
                {!isMobileVersion && (
                  <Col span={12}>
                    <HomeTitle
                      textTitle={HomeTitleText}
                      attrTextTitle={"text-title-my-learning-journey"}
                      dynamic={false}
                    />
                  </Col>
                )}
                <Col
                  span={isMobileVersion ? 24 : 12}
                  align={isMobileVersion ? "left" : "right"}
                >
                  <div style={styles.radioWrapper}>
                    {!isMobileVersion && (
                      <span style={styles.radioSpanFilter}>
                        {t("feature.feature_mylj.anchor.filter")}
                      </span>
                    )}
                    {/* {isMobileVersion && <SearchMobileLearningJourney />} */}
                    <Radio.Group
                      className={
                        isMobileVersion
                          ? "radio-button-my-learning-journey-mobile"
                          : "radio-button-my-learning-journey"
                      }
                      defaultValue="all"
                      buttonStyle="outline"
                      size="middle"
                      onChange={(e) => {
                        filterCategory(e.target.value);
                      }}
                    >
                      {radioData.map((item, index) => (
                        <Radio.Button
                          key={item.key}
                          value={item.value}
                          style={
                            isMobileVersion
                              ? styles.radioButtonMobile
                              : styles.radioButton
                          }
                        >
                          <span id={item.id}>{item.text}</span>
                        </Radio.Button>
                      ))}
                    </Radio.Group>
                  </div>
                </Col>
              </Row>
              <Row className="row-section-my-learning-journey">
                {loadingMyL ? (
                  <Loader />
                ) : (
                  <Flex className="h-100 w-100" wrap="wrap" gap="middle">
                    {catJourney && catJourney.length > 0
                      ? catJourney &&
                        catJourney.map((item, index) => renderCard(item, index))
                      : emptyState()}
                  </Flex>
                )}
              </Row>
            </>
          )
        ) : (
          <>
            <Row align={"top"} style={styles.rowHeader}>
              {!isMobileVersion && (
                <Col span={12}>
                  <HomeTitle
                    textTitle={HomeTitleText}
                    attrTextTitle={"text-title-my-learning-journey"}
                    dynamic={false}
                  />
                </Col>
              )}
              <Col
                span={isMobileVersion ? 24 : 12}
                align={isMobileVersion ? "left" : "right"}
              >
                <div style={styles.radioWrapper}>
                  {!isMobileVersion && (
                    <span style={styles.radioSpanFilter}>
                      {t("feature.feature_mylj.anchor.filter")}
                    </span>
                  )}
                  {/* {isMobileVersion && <SearchMobileLearningJourney />} */}
                  <Radio.Group
                    className={
                      isMobileVersion
                        ? "radio-button-my-learning-journey-mobile"
                        : "radio-button-my-learning-journey"
                    }
                    defaultValue="all"
                    buttonStyle="outline"
                    size="middle"
                    onChange={(e) => {
                      filterCategory(e.target.value);
                    }}
                  >
                    {radioData.map((item, index) => (
                      <Radio.Button
                        key={item.key}
                        value={item.value}
                        style={
                          isMobileVersion
                            ? styles.radioButtonMobile
                            : styles.radioButton
                        }
                      >
                        <span id={item.id}>{item.text}</span>
                      </Radio.Button>
                    ))}
                  </Radio.Group>
                </div>
              </Col>
            </Row>
            <Row className="row-section-my-learning-journey">
              {loadingMyL ? (
                <Loader />
              ) : (
                <Flex className="h-100 w-100" wrap="wrap" gap="middle">
                  {catJourney && catJourney.length > 0
                    ? catJourney &&
                      catJourney.map((item, index) => renderCard(item, index))
                    : emptyState()}
                </Flex>
              )}
            </Row>
          </>
        )}
      </ConfigProvider>
    </div>
  );
};

export default LearningJourney;
