import { useEffect, useState } from "react";
import { Button, Col, ConfigProvider, Image, Row, Drawer, Flex } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { Link, Outlet, useLocation } from "react-router-dom";
import { LoadingOutlined } from "@ant-design/icons";

import IcTeamMember from "../../../../assets/images/svgs/ic_team_teammonitoring.svg";
import img_emptystate_content_library from "../../../../assets/images/svgs/img_emptystate_content_library.svg";
import HomeTitle from "../../../../components/HomeTitle/index";
import { Loader } from "../../../../components/Loader";
import { whiteColor } from "../../../../config/constant/color/index";

import LearningEvent from "./elements/Sections/SectionsMobile/LearningEvent/index";
import LearningStatus from "./elements/Sections/SectionsMobile/LearningStatus/index";
import LearningEventDesktop from "./elements/Sections/SectionsDesktop/LearningEventDesktop/index";
import LearningStatusDesktop from "./elements/Sections/SectionsDesktop/LearningStatusDesktop/index";

// import styles
import styles from "./styles";

// for translate
import { useTranslation } from "react-i18next";
import { setLocalStorage } from "../../../../utils";

const TeamMonitoring = ({ isMobileVersion, isScallingVersion }) => {
  const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
  const { t, i18n } = useTranslation();
  const [isAnchor, setIsAnchor] = useState(false);
  const [homeTitle, setHomeTitle] = useState("");
  const [isEmptyDashboard, setIsEmptyDashboard] = useState(false);
  const [isEmptyEvent, setIsEmptyEvent] = useState(false);
  const [isEmptyStatus, setIsEmptyStatus] = useState(false);

  const [stateLoadingOverview, setStateLoadingOverview] = useState(true);
  const [stateDataOverview, setStateDataOverview] = useState();
  const [stateLoadingLearningStatus, setStateLoadingLearningStatus] =
    useState(false);
  const [stateLoadingEvent, setStateLoadingEvent] = useState(false);

  const stateLoad = {
    stateLoadingLearningStatus,
    setStateLoadingLearningStatus,
    stateLoadingEvent,
    setStateLoadingEvent,
  };

  const location = useLocation();

  const TMOutlet = {
    setHomeTitle,
    location,
    setIsEmptyDashboard,
    stateLoadingOverview,
    setStateLoadingOverview,
    stateLoad,
    setStateDataOverview,
  };

  useEffect(() => {
    const arrId = location.pathname.split("/");
    setIsAnchor(
      (arrId.indexOf("team-monitoring") === arrId.length - 1 &&
        isEmptyEvent === false) ||
        (arrId.indexOf("team-monitoring") === arrId.length - 1 &&
          isEmptyStatus === false) ||
        (arrId.indexOf("team-monitoring") === arrId.length - 1 &&
          isEmptyEvent === false &&
          isEmptyStatus === false)
        ? true
        : false,
    );
    if (arrId.indexOf("team-monitoring") === arrId.length - 1)
      setHomeTitle(t("feature.feature_tm.team_monitoring"));
  }, [location, isEmptyDashboard, reRenderMenu]);

  const locPathname = location.pathname;

  const isPageNoPadding =
    location.pathname === "/team-monitoring/event/detail" ||
    locPathname.includes("/team-monitoring/learning-status/detail") ||
    locPathname.includes("/team-monitoring/journey/") ||
    locPathname.includes("/team-monitoring/team-profile");

  // style for Dashboard section wrapper on Anchor page
  const colLeftStyle =
    isEmptyDashboard === false && isAnchor === true && isEmptyEvent === false
      ? {
          padding: isMobileVersion ? "20px 18px 24px" : "20px 35px 20px 40px",
          display: "flex",
          flexDirection: "column",
        }
      : {
          padding: isMobileVersion
            ? isPageNoPadding
              ? 0
              : "24px 18px"
            : "20px 35px 20px 40px",
        };

  // style for Dashboard section place on bottom Row
  // const rowBottomColLeftStyle = isEmptyDashboard === false && isAnchor === true ?
  // {
  //     height:"100%"
  // }
  // :
  // {
  //     height:"unset"
  // }

  const checkIsAnchorPage = () => {
    const arrId = location.pathname.split("/");
    if (arrId.indexOf("team-monitoring") === arrId.length - 1) return true;
  };

  useEffect(() => {
    if (isMobileVersion && homeTitle) {
      setLocalStorage("homeTitle", homeTitle);
    }

    return () => {
      localStorage.removeItem("homeTitle");
    };
  }, [homeTitle]);

  return (
    <div style={styles.contentWrapper}>
      <ConfigProvider
        theme={{
          token: styles.themeToken,
          components: {
            Table: {
              rowSelectedHoverBg: "none",
              rowSelectedBg: "none",
            },
          },
        }}
      >
        {isEmptyDashboard && isEmptyStatus && isEmptyEvent ? (
          <div
            style={{
              width: "100%",
              minHeight: "90vh",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              lineHeight: "normal",
              alignItems: "center",
              justifyContent: "center",
              padding: 53,
            }}
          >
            <Image
              preview={false}
              width={isMobileVersion ? 140 : 240}
              src={img_emptystate_content_library}
              alt="no content available yet"
            />
            <p
              style={{
                color: "#67686D",
                fontWeight: 500,
                fontSize: isMobileVersion ? 14 : 20,
              }}
            >
              {t("feature.feature_tm.member_no_program")}
            </p>
          </div>
        ) : (
          <Row className={isMobileVersion ? "h-auto" : "h-100"}>
            <Col
              span={isMobileVersion ? 24 : isAnchor ? 17 : 24}
              className="h-100"
              style={colLeftStyle}
            >
              {!isMobileVersion ? (
                <Row align={"top"} style={styles.rowHomeTitle}>
                  {/* if isAnchor, if Dasboard is Empty then 16 if not then 14. If not Anchor then 24 */}
                  <Col
                    span={
                      checkIsAnchorPage()
                        ? isEmptyDashboard && isEmptyEvent
                          ? 16
                          : 14
                        : 24
                    }
                  >
                    <HomeTitle
                      attrTextTitle={"text-title-team-monitoring"}
                      textTitle={homeTitle}
                      dynamic={false}
                    />
                  </Col>

                  {/* if Dashboard is Empty then 8 if not then 10 */}
                  <Col
                    span={isEmptyDashboard && isEmptyEvent ? 8 : 10}
                    style={{
                      display:
                        checkIsAnchorPage() &&
                        !stateLoadingOverview &&
                        !stateLoadingEvent &&
                        !stateLoadingLearningStatus
                          ? "block"
                          : "none",
                    }}
                  >
                    <Row style={styles.rowHeader}>
                      <div>
                        <div style={styles.memberWrapper}>
                          <div>
                            <Image
                              preview={false}
                              src={IcTeamMember}
                              height={32}
                            />
                          </div>
                          <div style={styles.countMemberStyle}>
                            {stateLoadingOverview ? (
                              <LoadingOutlined style={{ margin: 0 }} spin />
                            ) : stateDataOverview !== undefined ? (
                              stateDataOverview.count_team
                            ) : (
                              0
                            )}{" "}
                            {t("feature.feature_tm.member")}
                          </div>
                        </div>
                      </div>
                      <div className="btn-link-showteamprofile-team-monitoring">
                        <Link
                          to={`/team-monitoring/team-profile`}
                          name="btn-link-showteamprofile-team-monitoring"
                        >
                          <Button
                            className="btn-showteamprofile-teammonitoring"
                            style={styles.styleButtonShowTeam}
                          >
                            <span style={styles.lineHeightNormal}>
                              {t("feature.feature_tm.show_team_profile")}
                            </span>
                          </Button>
                        </Link>
                      </div>
                    </Row>
                  </Col>
                </Row>
              ) : (
                ""
              )}

              <Row
                className={
                  isMobileVersion ? "" : isAnchor ? "padding-bottom-20" : ""
                }
              >
                <Outlet context={[TMOutlet]} />
              </Row>
            </Col>

            <Col
              span={
                isMobileVersion
                  ? 24
                  : isAnchor &&
                    !stateLoadingOverview &&
                    !stateLoadingEvent &&
                    !stateLoadingLearningStatus
                  ? 7
                  : 0
              }
              className="h-100"
              style={{
                background: isMobileVersion ? "none" : whiteColor,
                display:
                  isAnchor &&
                  !stateLoadingOverview &&
                  !stateLoadingEvent &&
                  !stateLoadingLearningStatus
                    ? "block"
                    : "none",
                paddingTop: isMobileVersion ? 0 : "20px",
              }}
            >
              {!isMobileVersion && (
                <Row align={"top"} style={styles.rowHomeTitleRight}>
                  <div style={styles.visibleHidden}>
                    <HomeTitle textTitle={homeTitle} dynamic={false} />
                  </div>
                </Row>
              )}

              <Row
                style={styles.rightColumnStyle(isMobileVersion)}
                gutter={[0, isMobileVersion ? 24 : 20]}
              >
                <Col
                  className="w-100 h-100"
                  style={{
                    display: isEmptyStatus ? "none" : "block",
                  }}
                >
                  {!location.pathname.includes("/learning-status/detail") &&
                    !location.pathname.includes("/team-profile") &&
                    (isMobileVersion ? (
                      <LearningStatus
                        isEmptyEvent={isEmptyEvent}
                        setIsEmptyStatus={setIsEmptyStatus}
                        stateLoad={stateLoad}
                        isMobileVersion={isMobileVersion}
                        isScallingVersion={isScallingVersion}
                      />
                    ) : (
                      <LearningStatusDesktop
                        isEmptyEvent={isEmptyEvent}
                        setIsEmptyStatus={setIsEmptyStatus}
                        stateLoad={stateLoad}
                      />
                    ))}
                </Col>

                <Col
                  className="w-100 h-100"
                  style={{
                    display: isEmptyEvent ? "none" : "block",
                  }}
                >
                  {isMobileVersion ? (
                    <LearningEvent
                      setIsEmptyEvent={setIsEmptyEvent}
                      isEmptyStatus={isEmptyStatus}
                      stateLoad={stateLoad}
                      isMobileVersion={isMobileVersion}
                      isScallingVersion={isScallingVersion}
                    />
                  ) : (
                    <LearningEventDesktop
                      setIsEmptyEvent={setIsEmptyEvent}
                      isEmptyStatus={isEmptyStatus}
                      stateLoad={stateLoad}
                    />
                  )}
                </Col>
              </Row>
            </Col>
          </Row>
        )}
      </ConfigProvider>
    </div>
  );
};

export default TeamMonitoring;
