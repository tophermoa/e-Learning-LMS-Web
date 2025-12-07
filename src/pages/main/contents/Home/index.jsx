import React, { useState } from "react";
import { ConfigProvider, Col, Row, Modal, Button, Skeleton } from "antd";
import HomeTitle from "../../../../components/HomeTitle/index";
import Banner from "./elements/Banner/index";
import OngoingCourse from "./elements/OngoingCourse/index";
import NewPrograms from "./elements/NewPrograms/index";
import ExpiringCourses from "./elements/ExpiringProgram/index";
import OngoingPrograms from "./elements/OngoingPrograms/index";
import UpcomingEvents from "./elements/UpcomingEvents/index";
import { useLocation, Link, useOutletContext } from "react-router-dom";
import { useEffect } from "react";
import ModalSuccessCheck from "../../../../components/ModalSuccessCheck";
import { Loader } from "../../../../components/Loader";
import useActions from "./hooks/useActions";
import Icon, { TrophyFilled } from "@ant-design/icons";
import {
  ColorPrimary,
  colorTextTitleMobile,
} from "../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

// styles
import styles from "./styles";
import IMyLearningJourneyMobile from "../../../../assets/images/custom_svgs/IMyLearningJourneyMobile.jsx";
import ILeaderboard from "../../../../assets/images/custom_svgs/ILeaderboard.jsx";
import OngoingCourseMobile from "./elements/OngoingCourse/ongoingCourseMobile.jsx";
import NewProgramsMobile from "./elements/NewPrograms/newProgramsMobile.jsx";
import UpcomingEventsMobile from "./elements/UpcomingEvents/upcomingEventsMobile.jsx";
import ExpiringProgramMobile from "./elements/ExpiringProgram/ExpiringProgramMobile.jsx";

const Home = ({ isMobileVersion }) => {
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

  const [modalChangePassword, setModalChangePassword] = useState(false);
  const [isOngoingCourseEmpty, setIsOngoingCourseEmpty] = useState(null);
  const [isNewProgramEmpty, setIsNewProgramEmpty] = useState(null);
  const [isExpiringProgramEmpty, setIsExpiringProgramEmpty] = useState(null);
  const [isOngoingProgramEmpty, setIsOngoingProgramEmpty] = useState(null);
  const [isEventsEmpty, setIsEventsEmpty] = useState(null);
  const [isOneCol, setIsOneCol] = useState(null);

  const { loadingHome, setLoadingHome } = useActions();

  const HomeTitleText = () => (
    <>
      {userData.userName === undefined ? (
        <Skeleton.Input active />
      ) : isMobileVersion ? (
        <>
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              color: colorTextTitleMobile,
              display: "block",
              marginBottom: 4,
            }}
          >
            {t("feature.home.main_content.hi")}{" "}
            <span style={styles.homeTitle}>{userData.userName}</span>.{" "}
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: colorTextTitleMobile,
              display: "block",
            }}
          >
            {t("feature.home.main_content.lets_go")}
          </span>
        </>
      ) : (
        <>
          {t("feature.home.main_content.hi")}{" "}
          <span style={styles.homeTitle}>{userData.userName}</span>.{" "}
          {t("feature.home.main_content.lets_go")}
        </>
      )}
    </>
  );

  let location = useLocation();

  const handleOneCol = (exprEmpty, ongpEmpty, evEmpty) => {
    if (exprEmpty === true && ongpEmpty === true && evEmpty === true) {
      let dataOneCol = {
        colspanleft: 24,
        colspanright: "none",
        visible: "none",
      };
      setIsOneCol(dataOneCol);
    } else {
      let dataOneColfalse = {
        colspanleft: 16,
        colspanright: 8,
        visible: "block",
      };
      setIsOneCol(dataOneColfalse);
    }
  };

  useEffect(() => {
    if (location.state) {
      if (location.state.successPassword == 1) {
        setModalChangePassword(true);
      }
    }

    //clear locatStorage pageBack
    localStorage.removeItem("pageBack");
  }, []);

  useEffect(() => {
    // call useEffect everytime loading, isExpiringProgramEmpty, isOngoingProgramEmpty firing
    if (
      loading === false &&
      isExpiringProgramEmpty !== null &&
      isOngoingProgramEmpty !== null &&
      isEventsEmpty !== null
    )
      handleOneCol(
        isExpiringProgramEmpty,
        isOngoingProgramEmpty,
        isEventsEmpty,
      );
  }, [loading, isExpiringProgramEmpty, isOngoingProgramEmpty, isEventsEmpty]);

  useEffect(() => {
    // refetch list journey after play module
    if (mainState.reFetchJourney === true) mainState.setTrigerFetch(true);
  }, []);

  const renderMobileVersion = (
    <div>
      <ConfigProvider
        theme={{
          components: {
            Carousel: styles.themeComponentsCarousel,
            Progress: styles.themeComponentsProgress,
          },
          token: styles.themeTokenMobile,
        }}
      >
        <Row gutter={[40]} style={{ height: "100%" }}>
          <Col
            span={isOneCol !== null && isOneCol.colspanleft}
            className="h-100"
            style={{ maxWidth: "100%" }}
          >
            <Row className="h-100" gutter={[15, 15]}>
              <Col style={styles.colBanner}>
                <Banner
                  journeyLength={listJourney.length}
                  isMobileVersion={isMobileVersion}
                />
              </Col>
            </Row>
          </Col>
        </Row>

        <div style={{ padding: "20px 18px" }}>
          <Row align={"top"} style={styles.rowHomeTitle}>
            <HomeTitle
              textTitle={<HomeTitleText />}
              usrDataName={userData.userName}
              dynamic={true}
              isMobileVersion={true}
            />
          </Row>
          <Row style={styles.cardWrapperMobile}>
            <Link
              to={`/my-learning-journey`}
              style={{ height: "56px", width: "100%" }}
            >
              <div style={styles.cardBodyMobile}>
                <div style={styles.cardContentMobile}>
                  <Icon
                    component={IMyLearningJourneyMobile}
                    style={{ color: ColorPrimary }}
                  />
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "500",
                      color: colorTextTitleMobile,
                      lineHeight: "14px",
                      textAlign: "left",
                      // width: "20vw",
                    }}
                  >
                    {t("main.sidebar.my_learning_journey")}
                  </span>
                </div>
              </div>
            </Link>

            <Link
              to={`/leaderboards`}
              style={{ height: "56px", width: "100%" }}
            >
              <div style={styles.cardBodyMobile}>
                <div style={styles.cardContentMobile}>
                  <Icon
                    component={ILeaderboard}
                    style={{ color: ColorPrimary }}
                  />
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "500",
                      color: colorTextTitleMobile,
                      lineHeight: "14px",
                      textAlign: "left",
                    }}
                  >
                    {t("main.sidebar.leaderboards")}
                  </span>
                </div>
              </div>
            </Link>
          </Row>
          <Row>
            <OngoingCourseMobile
              listCourseOngoing={listCourse}
              onGoingCourseLoading={loading}
              listJourneyOGC={listJourney}
              isEmptySetter={setIsOngoingCourseEmpty}
            />
          </Row>
          <Row>
            <ExpiringProgramMobile
              listJourneyExpiring={listJourney}
              expiringLoading={loading}
              isEmptySetter={setIsExpiringProgramEmpty}
            />
          </Row>
          <Row>
            <UpcomingEventsMobile
              eventsLoading={loading}
              isEmptySetter={setIsEventsEmpty}
            />
          </Row>
          <Row>
            <NewProgramsMobile
              listJourneyDataNewPrograms={listJourney}
              newProgramsLoading={loading}
              isEmptySetter={setIsNewProgramEmpty}
            />
          </Row>
        </div>
      </ConfigProvider>
    </div>
  );

  return isMobileVersion ? (
    renderMobileVersion
  ) : (
    <div style={styles.homeWrapper}>
      <ConfigProvider
        theme={{
          components: {
            Carousel: styles.themeComponentsCarousel,
            Progress: styles.themeComponentsProgress,
          },
          token: styles.themeToken,
        }}
      >
        <Row align={"top"} style={styles.rowHomeTitle}>
          <HomeTitle
            textTitle={<HomeTitleText />}
            usrDataName={userData.userName}
            dynamic={true}
          />
        </Row>
        <Row
          gutter={[40]}
          style={
            isOneCol === null
              ? styles.rowWrapperOneColNull
              : styles.rowWrapperOneColNotNull
          }
        >
          {isOneCol === null ? <Loader /> : <></>}
          <Col
            span={isOneCol !== null && isOneCol.colspanleft}
            className="h-100"
          >
            <Row className="h-100" gutter={[15, 15]}>
              <Col style={styles.colBanner}>
                <Banner
                  isOneCol={isOneCol}
                  journeyLength={listJourney.length}
                />
              </Col>
              <Col
                className="h-100 w-100"
                style={{
                  display:
                    isOneCol !== null
                      ? isOngoingCourseEmpty
                        ? "none"
                        : "block"
                      : "none",
                }}
              >
                <OngoingCourse
                  listCourseOngoing={listCourse}
                  onGoingCourseLoading={loading}
                  listJourneyOGC={listJourney}
                  isEmptySetter={setIsOngoingCourseEmpty}
                />
              </Col>
              <Col
                className="h-100 w-100"
                style={{
                  display:
                    isOneCol !== null
                      ? isNewProgramEmpty
                        ? "none"
                        : "block"
                      : "none",
                }}
              >
                <NewPrograms
                  listJourneyDataNewPrograms={listJourney}
                  newProgramsLoading={loading}
                  isEmptySetter={setIsNewProgramEmpty}
                />
              </Col>
            </Row>
          </Col>
          <Col
            span={isOneCol !== null && isOneCol.colspanright}
            style={{ display: isOneCol !== null && isOneCol.visible }}
          >
            <Row gutter={[4, 16]}>
              <Col
                className="w-100 h-100"
                style={{
                  display:
                    isOneCol !== null
                      ? isExpiringProgramEmpty
                        ? "none"
                        : "block"
                      : "none",
                }}
              >
                <ExpiringCourses
                  listJourneyExpiring={listJourney}
                  expiringLoading={loading}
                  isEmptySetter={setIsExpiringProgramEmpty}
                />
              </Col>
              <Col
                className="w-100 h-100"
                style={{
                  display:
                    isOneCol !== null
                      ? isEventsEmpty
                        ? "none"
                        : "block"
                      : "none",
                }}
              >
                <UpcomingEvents
                  eventsLoading={loading}
                  isEmptySetter={setIsEventsEmpty}
                />
              </Col>
              <Col
                className="w-100 h-100"
                style={{
                  display:
                    isOneCol !== null
                      ? isOngoingProgramEmpty
                        ? "none"
                        : "block"
                      : "none",
                }}
              >
                <OngoingPrograms
                  listJourneyDataOngoingProgram={listJourney}
                  onGoingProgramLoading={loading}
                  listAllData={allJourneyData}
                  isEmptySetter={setIsOngoingProgramEmpty}
                />
              </Col>
            </Row>
          </Col>
        </Row>

        <ModalSuccessCheck
          mainState={undefined}
          confirmRating={false}
          textTitle={t(
            "feature.home.pop_up_change_password.password_successfully_changed",
          )}
          textDesc={t(
            "feature.home.pop_up_change_password.please_use_new_password_next_login",
          )}
          setModalSuccess={setModalChangePassword}
          modalSuccess={modalChangePassword}
        />
      </ConfigProvider>
    </div>
  );
};

export default Home;
