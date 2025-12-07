import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  Button,
  Card,
  Col,
  Divider,
  Image,
  List,
  Modal,
  Progress,
  Row,
  Skeleton,
} from "antd";
import { CloseOutlined, RightOutlined } from "@ant-design/icons";

import dummyImage from "../../../../../../../../assets/images/png/general/img_thumb_default.png";
import { Loader } from "../../../../../../../../components/Loader";
import {
  ColorPrimary,
  progressBarCircle,
  textTitleDesc,
  progressCompleteColor,
} from "../../../../../../../../config/constant/color/index";

import LearningStatusItem from "../../../LearningStatusItem";
import useActions from "./hooks/useActions";
import styles from "./styles";

// for translate
import { useTranslation } from "react-i18next";
import SectionTitleMobile from "../../../SectionTitleMobile";

const LearningStatus = ({
  isEmptyEvent,
  setIsEmptyStatus,
  stateLoad,
  isMobileVersion,
  isScallingVersion,
}) => {
  const { t, i18n } = useTranslation();

  let navigate = useNavigate();

  const {
    loadingTeamLearningStatus,
    dataLearningStatus,
    totalData,
    indexScrollLS,
    setIndexScrollLS,
  } = useActions(setIsEmptyStatus, stateLoad, isMobileVersion);

  const [openModal, setOpenModal] = useState(false);
  const [dataModal, setDataModal] = useState();

  const sortDataModal = (data) => {
    const dataSort = data.journeys.sort(
      (first, sec) => first.progress - sec.progress,
    );

    data.journeys = dataSort;
    setDataModal(data);
  };

  const handleNavigation = (id) => {
    navigate(`/team-monitoring/member/profile/${id}`);
  };

  // const styleCardLearningStatus = isEmptyEvent ?
  // {
  //     height:"auto",
  //     maxHeight:"calc(100vh - 248px)",
  //     overflowY:"auto",
  //     width:"100%"
  // }
  // :
  // {
  //     width:"100%"
  // }

  const styleCardLearningStatus = {
    width: "100%",
  };

  const handleClicOpenModalListLearningStatus = (data) => {
    if (!isMobileVersion) return;

    setOpenModal(!openModal);
    sortDataModal(data);
  };

  return (
    <>
      {isMobileVersion && (
        <SectionTitleMobile
          buttonLink
          linkTo={`/team-monitoring/learning-status/detail`}
          buttonText={t("feature.feature_tm.more")}
          noCounter
          title={t("feature.feature_tm.learning_status")}
        />
      )}

      <Card
        style={styles.cardStyle}
        variant="outlined"
        styles={{
          body: styles.bodyStyle(isMobileVersion),
        }}
      >
        {!isMobileVersion && (
          <Row style={styles.rowStyle}>
            <Col span={14} style={styles.col14}>
              <div style={styles.sizeLS}>
                {t("feature.feature_tm.learning_status")}
              </div>
            </Col>
            <Col span={10}>
              <Link
                to={`/team-monitoring/learning-status/detail`}
                name="btn-link-showdetaillearningstatus-team-monitoring"
              >
                <Button
                  className="btn-showdetaillearningstatus-teammonitoring"
                  style={styles.btnShow}
                >
                  <span style={styles.lhnormal}>
                    {t("feature.feature_tm.show_all")}
                  </span>
                </Button>
              </Link>
            </Col>
          </Row>
        )}

        <Row>
          <div
            className={`card-teamlearningstatus ${
              isEmptyEvent
                ? "limit-list-empty"
                : isMobileVersion
                ? ""
                : "limit-list-168"
            }`}
            id="scrollable-learning-status"
            style={styleCardLearningStatus}
          >
            {loadingTeamLearningStatus ? (
              <Loader />
            ) : isMobileVersion ? (
              <LearningStatusItem
                dataCountMax={3}
                dataSource={dataLearningStatus}
                isMobileVersion={isMobileVersion}
                onClick={handleClicOpenModalListLearningStatus}
                loading={loadingTeamLearningStatus}
              />
            ) : (
              <InfiniteScroll
                dataLength={dataLearningStatus.length}
                next={() => setIndexScrollLS(dataLearningStatus.length)}
                hasMore={dataLearningStatus.length < totalData}
                loader={
                  <Skeleton
                    paragraph={{
                      rows: 1,
                    }}
                    active
                  />
                }
                scrollableTarget="scrollable-learning-status"
              >
                <LearningStatusItem
                  dataSource={dataLearningStatus}
                  isMobileVersion={isMobileVersion}
                  onClick={handleClicOpenModalListLearningStatus}
                  loading={loadingTeamLearningStatus}
                />
              </InfiniteScroll>
            )}
          </div>
        </Row>
      </Card>

      <Modal
        centered
        className={
          isMobileVersion
            ? "modal-detail-all-program modal-detail-all-program-mobile"
            : "modal-detail-all-program"
        }
        closeIcon={
          <div
            style={styles.closeWrapper(isMobileVersion)}
            id="btn-modal-close-info-list-program-team-profile"
          >
            <CloseOutlined style={styles.icClose} />
          </div>
        }
        footer={false}
        keyboard
        onCancel={() => {
          setOpenModal(!openModal);
        }}
        open={openModal}
        style={{ borderRadius: isMobileVersion ? "12px" : "24px" }}
        title={
          dataModal !== undefined && dataModal !== null ? (
            <div style={isMobileVersion ? { padding: "0 18px" } : {}}>
              {dataModal.fullname}
            </div>
          ) : (
            ""
          )
        }
        transitionName="ant-fade"
        width={
          isMobileVersion ? (isScallingVersion ? `${462 * 0.9}px` : "90%") : 462
        }
      >
        {dataModal !== undefined && dataModal !== null ? (
          <>
            <div style={styles.titleOngoingWrap(isMobileVersion)}>
              <span style={styles.onGoingCount}>
                {t("feature.feature_tm.ongoing_program")} (
                {dataModal.total_ongoing})
              </span>
            </div>

            {!isMobileVersion && <Divider style={styles.dividerStyle} />}

            <div style={styles.dataModalWrap(isMobileVersion)}>
              {dataModal.journeys.length > 0
                ? dataModal.journeys
                    .filter(item => item.progress !== 100)
                    .map((item, index) =>
                      item.is_completed < 1 ? (
                        <div
                          className="list-program-ongoing-team-profile"
                          key={index}
                          style={{
                            marginBottom:
                              index < dataModal.journeys.filter(j => j.progress !== 100).length - 1
                                ? isMobileVersion
                                  ? 12
                                  : "10px"
                                : 0,
                            display: "flex",
                            alignItems: "center",
                            paddingRight: isMobileVersion ? 8 : "26px",
                          }}
                        >
                          {/* program progress circle */}
                          <Progress
                            type="circle"
                            strokeColor={
                              isMobileVersion
                                ? progressCompleteColor
                                : progressBarCircle
                            }
                            percent={item.progress}
                            size={isMobileVersion ? 43 : 40}
                          />
                          <span style={styles.programNameStyle(isMobileVersion)}>
                            {/* program name */}
                            {item.name}
                          </span>
                        </div>
                      ) : null,
                    )
                : null}
            </div>
          </>
        ) : null}
      </Modal>
    </>
  );
};

export default LearningStatus;
