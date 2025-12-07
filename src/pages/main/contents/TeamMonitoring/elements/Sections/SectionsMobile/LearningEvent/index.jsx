import { Button, Card, Col, Image, List, Row } from "antd";
import { Link } from "react-router-dom";

import { Loader } from "../../../../../../../../components/Loader";

// import styles
import styles from "./styles";

// for translate
import { useTranslation } from "react-i18next";

import useActions from "./hooks/useActions";

import SectionTitleMobile from "../../../SectionTitleMobile";
import LearningEventItem from "../../../LearningEventItem";
import ModalDetailEvent from "../../../ModalDetailEvent";

const LearningEvent = ({
  setIsEmptyEvent,
  isEmptyStatus,
  stateLoad,
  isMobileVersion,
}) => {
  const { t, i18n } = useTranslation();

  const {
    loadingListEvent,
    dataListEvent,

    fetchEventDetail,
    isOpenModalEventDetail,
    setIsOpenModalEventDetail,
    dataEventDetail,
    loadingEventDetail,
    confirmUser,
    notConfirmUser,
    declineUser,
  } = useActions(setIsEmptyEvent, stateLoad);

  return (
    <>
      {isMobileVersion && (
        <SectionTitleMobile
          buttonLink
          linkTo={`/team-monitoring/event/detail`}
          buttonText={t("feature.feature_tm.more")}
          noCounter
          title={t("feature.feature_tm.learning_event")}
        />
      )}
      <Card
        variant="outlined"
        style={styles.cardStyle}
        styles={{
          body: styles.bodyStyleCard(isMobileVersion),
        }}
      >
        {!isMobileVersion && (
          <Row style={styles.rowStyle}>
            <Col span={14} style={styles.colLEStyle}>
              <div style={styles.LEWording}>
                {t("feature.feature_tm.learning_event")}
              </div>
            </Col>
            <Col span={10}>
              <Link
                to={`/team-monitoring/event/detail`}
                name="btn-link-showcalendar-team-monitoring"
              >
                <Button
                  className="btn-showcalendar-teammonitoring"
                  style={styles.btnShow}
                >
                  <span style={styles.lineheightNormal}>
                    {t("feature.feature_tm.show_calendar")}
                  </span>
                </Button>
              </Link>
            </Col>
          </Row>
        )}

        <Row>
          <div
            className={`card-listlearningevent ${
              isEmptyStatus
                ? "limit-list-empty-event"
                : isMobileVersion
                ? "limit-list-mobile"
                : "limit-list-168-event"
            }`}
            style={styles.width100}
          >
            {loadingListEvent ? (
              <Loader />
            ) : (
              <List
                className="limit-list text-start w-100 list-event"
                itemLayout="horizontal"
                dataSource={dataListEvent}
                size="medium"
                renderItem={(item, index) => {
                  if (isMobileVersion && index >= 2) return;

                  return (
                    <List.Item
                      key={item.id}
                      data-id={item.id}
                      id="list-data-event-teammonitoring-mobile"
                    >
                      <List.Item.Meta
                        className="align-items-center"
                        title={item.fullname}
                        description={
                          <LearningEventItem
                            data={item}
                            onClick={fetchEventDetail}
                            isMobileVersion={isMobileVersion}
                          />
                        }
                      />
                    </List.Item>
                  );
                }}
              />
            )}
          </div>
        </Row>
      </Card>

      <ModalDetailEvent
        data={dataEventDetail}
        loading={loadingEventDetail}
        isMobileVersion={isMobileVersion}
        open={isOpenModalEventDetail}
        onClose={() => setIsOpenModalEventDetail(false)}
        confirmUser={confirmUser}
        notConfirmUser={notConfirmUser}
        declineUser={declineUser}
      />
    </>
  );
};

export default LearningEvent;
