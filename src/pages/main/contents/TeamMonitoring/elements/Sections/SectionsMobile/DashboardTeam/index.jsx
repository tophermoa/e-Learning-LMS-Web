import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { Button, Card, Flex, Image, Progress, Row, Space } from "antd";
import { LoadingOutlined, RightOutlined } from "@ant-design/icons";

import dummyImage from "../../../../../../../../assets/images/png/general/img_thumb_default.png";
import IcTotalMembersCard from "../../../../../../../../assets/images/svgs/ic_cardteamprogram_teammonitoring.svg";
import { Loader } from "../../../../../../../../components/Loader";
import {
  progressBarLine,
  ColorPrimary,
  whiteColor,
  progressBarTeamMonitoring,
} from "../../../../../../../../config/constant/color/index";

import useActions from "./hooks/useActions";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

import CardOngoingProgramMobile from "../../../CardOngoingProgramsMobile";
import SectionTitleMobile from "../../../SectionTitleMobile";
import ModalListOngoingProgram from "../../../ModalListOngoingProgram";

const DashboardTeam = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const [TMOutlet] = useOutletContext();

  const [limitedData, setLimitedData] = useState(false);

  const {
    stateLoad,
    stateLoadingOverview,
    setIsEmptyDashboard,
    setStateLoadingOverview, // setStateLoadingOverview is from Anchor Page Team Monitoring
    setStateDataOverview, // setStateDataOverview is from Anchor Page Team Monitoring
  } = TMOutlet;

  const {
    loadingOverview,
    programs,
    dataOverview,
    drawerListOpen,
    setDrawerListOpen,
  } = useActions(setStateLoadingOverview, setStateDataOverview);

  const countProgress = (total_completed_user, total_user) => {
    return (total_completed_user / total_user) * 100;
  };

  useEffect(() => {
    if (programs.length === 0) {
      setIsEmptyDashboard(true);
    } else {
      setIsEmptyDashboard(false);

      // if (programs.length > 2) {
      //   setLimitedData(true);
      // }
    }
  }, [programs]);

  return (
    <>
      {!stateLoadingOverview &&
      !stateLoad.stateLoadingEvent &&
      !stateLoad.stateLoadingLearningStatus ? (
        <>
          {isMobileVersion && (
            <SectionTitleMobile
              onClick={() => setLimitedData(false)}
              // buttonLink
              // linkTo={`/team-monitoring/ongoing-team-program`}
              buttonText={t("feature.feature_tm.more")}
              title={t("feature.feature_tm.ongoing_team_program")}
              data={programs}
              loading={loadingOverview}
              // noButton={!limitedData}
              noButton={true}
            />
          )}

          <Card
            className="card-ongoingprogram-teammonitoring"
            style={styles.wrapperCardOngoing}
            variant="outlined"
            styles={{
              body: styles.bodyStyleCardOngoing(isMobileVersion),
            }}
          >
            <Row style={styles.paddingRow(isMobileVersion)}>
              {!isMobileVersion ? (
                <div style={styles.totalOngoing}>
                  <span text-title="text-title-ongoing-team-program-team-monitoring">
                    {t("feature.feature_tm.ongoing_team_program")}
                  </span>{" "}
                  (
                  {loadingOverview ? (
                    <LoadingOutlined style={{ margin: 0 }} spin />
                  ) : dataOverview !== undefined ? (
                    programs.length
                  ) : (
                    0
                  )}
                  )
                </div>
              ) : (
                ""
              )}

              {/* <div style={{width:"100%",height:"auto",overflowY:"auto",maxHeight:"calc(100vh - 311px)"}}> */}

              <div
                style={{
                  width: "100%",
                  overflowY: "auto",
                  overflowX: "hidden",
                  height: isMobileVersion
                    ? "auto"
                    : programs.length > 0
                    // ? "467px"
                    ? "467px"
                    : "auto",
                }}
              >
                <Flex wrap="wrap" gap={isMobileVersion ? 18 : "large"}>
                  {loadingOverview === false ? (
                    programs.length > 0 ? (
                      programs.map((item, index) => {
                        // if (limitedData && isMobileVersion && index > 1) {
                        //   return;
                        // }

                        if (isMobileVersion) {
                          return (
                            <CardOngoingProgramMobile
                              key={`ongoing-program-mobile-${index}`}
                              index={index}
                              item={item}
                              countProgress={countProgress}
                            />
                          );
                        }

                        return (
                          <Row
                            style={styles.rowCardStyle(isMobileVersion)}
                            key={item.program_id}
                          >
                            <Space direction="vertical" size={0}>
                              <div style={styles.thumbnailWrapper}>
                                <Image
                                  preview={false}
                                  width={180}
                                  height={114}
                                  style={styles.thumbnailStyle}
                                  src={
                                    item.thumbnail
                                  }
                                  fallback={dummyImage}
                                  alt="Ongoing Team Program"
                                />
                              </div>
                              <div style={styles.programNameWrapper}>
                                <div
                                  className="break-dots-second-line"
                                  style={styles.programName}
                                >
                                  {item.program_name}
                                </div>
                              </div>
                              <div style={styles.middleWrapper}>
                                <img
                                  style={styles.membersCompleteImg}
                                  src={IcTotalMembersCard}
                                  alt="icon members completed"
                                />
                                <span style={styles.membersCompleteWord}>
                                  {item.total_completed_user}/{item.total_user}{" "}
                                  {t("feature.feature_tm.member_completed")}
                                </span>
                              </div>
                              <div className="progress-bar-members-completed">
                                <Progress
                                  percent={countProgress(
                                    item.total_completed_user,
                                    item.total_user,
                                  )}
                                  type="line"
                                  showInfo={false}
                                  strokeColor={progressBarTeamMonitoring}
                                />
                              </div>
                              <div>
                                <Link
                                  to={`/team-monitoring/journey/${item.program_id}`}
                                  data-index={item.program_id}
                                  name="btn-view-ongoing-team-team-monitoring"
                                >
                                  <Button
                                    className="btn-primary"
                                    block
                                    style={styles.btnView}
                                  >
                                    {t("feature.feature_tm.view")}
                                  </Button>
                                </Link>
                              </div>
                            </Space>
                          </Row>
                        );
                      })
                    ) : (
                      <>
                        <span style={styles.noUser}>
                          {t("feature.feature_tm.member_no_program")}
                        </span>
                      </>
                    )
                  ) : (
                    <Loader />
                  )}
                </Flex>
              </div>
            </Row>
          </Card>

          {isMobileVersion && (
            <ModalListOngoingProgram
              countProgress={countProgress}
              data={programs}
              isLoading={loadingOverview}
              onClose={() => setDrawerListOpen(false)}
              open={drawerListOpen}
            />
          )}
        </>
      ) : (
        <Loader />
      )}
    </>
  );
};

export default DashboardTeam;
