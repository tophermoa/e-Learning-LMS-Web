import { Modal, Skeleton, Row, Col } from "antd";
import { CloseOutlined } from "@ant-design/icons";

import ICalendar from "../../../../../../assets/images/custom_svgs/ICalendar";
import IClock from "../../../../../../assets/images/custom_svgs/IClock";
import ILocation from "../../../../../../assets/images/custom_svgs/ILocation";
import IMic from "../../../../../../assets/images/custom_svgs/IMic";
import { ColorPrimary,colorTextTitleMobile } from "../../../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

import styles from "./styles";

function ModalDetailEvent({
  isMobileVersion,
  open,
  onClose,
  data,
  loading,
  confirmUser,
  notConfirmUser,
  declineUser,
}) {
  const { t } = useTranslation();

  const handleOnCancel = () => {
    setTimeout(() => {
      document.getElementById("content-popup-events-calendar").scrollTo(0, 0);
    }, 200);
    onClose();
  };

  const renderModalContent = () => {
    return (
      <div id="content-popup-events-calendar" style={styles.wrapperOut}>
        <div style={styles.descWrap(isMobileVersion)}>{data.description}</div>
        <div style={styles.marginBottom31}>
          <Row
            style={{
              ...styles.marginBottom11,
              gap: isMobileVersion ? 12 : 0,
            }}
          >
            <Col
              span={isMobileVersion ? 24 : 12}
              style={styles.flexAlignCenter}
            >
              <div style={styles.marginRight8FlexAlignCenter}>
                <ICalendar width={16} height={16} fill={ColorPrimary} />
              </div>
              <div style={styles.textDetailInfo}>{data.date_range}</div>
            </Col>

            <Col
              span={isMobileVersion ? 24 : 12}
              style={styles.flexAlignCenter}
            >
              <div style={styles.marginRight8FlexAlignCenter}>
                <ILocation width={16} height={16} fill={ColorPrimary} />
              </div>
              <div style={styles.textDetailInfo}>{data.location}</div>
            </Col>
          </Row>

          <Row style={isMobileVersion ? { gap: 12 } : {}}>
            <Col
              span={isMobileVersion ? 24 : 12}
              style={styles.flexAlignCenter}
            >
              <div style={styles.marginRight8FlexAlignCenter}>
                <IClock width={16} height={16} fill={ColorPrimary} />
              </div>
              <div style={styles.textDetailInfo}>{data.time_range}</div>
            </Col>

            <Col
              span={isMobileVersion ? 24 : 12}
              style={styles.flexAlignCenter}
            >
              <div style={styles.marginRight8FlexAlignCenter}>
                <IMic width={16} height={16} fill={ColorPrimary} />
              </div>
              <div style={styles.textDetailInfo}>{data.trainer}</div>
            </Col>
          </Row>
        </div>
        <div>
          <div style={styles.marginBottom20}>
            <span style={styles.spanMemberConfirmed}>
              {t("feature.feature_tm.confirmed")} ({confirmUser.length})
            </span>
            <div
              className={`list-member-datemodal ${
                isMobileVersion ? "mobile" : ""
              }`}
              style={{
                display: confirmUser.length > 0 ? "block" : "none",
              }}
            >
              <ul>
                {confirmUser.length > 0
                  ? confirmUser.map((member) => (
                      <li key={member.id}>
                        {member.firstname} {member.lastname}
                      </li>
                    ))
                  : ""}
              </ul>
            </div>
          </div>
          <div style={styles.marginBottom20}>
            <span style={styles.spanMemberNotConfirmed}>
              {t("feature.feature_tm.not_confirmed")} ({notConfirmUser.length})
            </span>
            <div
              className={`list-member-datemodal ${
                isMobileVersion ? "mobile" : ""
              }`}
              style={{
                display: notConfirmUser.length > 0 ? "block" : "none",
              }}
            >
              <ul>
                {notConfirmUser.length > 0
                  ? notConfirmUser.map((member) => (
                      <li key={member.id}>
                        {member.firstname} {member.lastname}
                      </li>
                    ))
                  : ""}
              </ul>
            </div>
          </div>
          <div style={styles.marginBottom20}>
            <span style={styles.spanMemberDeclined}>
              {t("feature.feature_tm.declined")} ({declineUser.length})
            </span>
            <div
              className={`list-member-datemodal ${
                isMobileVersion ? "mobile" : ""
              }`}
              style={{
                display: declineUser.length > 0 ? "block" : "none",
              }}
            >
              <ul>
                {declineUser.length > 0
                  ? declineUser.map((member) => (
                      <li key={member.id}>
                        {member.firstname} {member.lastname}
                      </li>
                    ))
                  : ""}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderModalLoading = () => {
    return (
      <div id="content-popup-events-calendar" style={styles.wrapperOut}>
        <div style={styles.descWrap(isMobileVersion)}>
          <Skeleton paragraph={{ rows: 4 }} size={18} active />
        </div>

        <div style={styles.marginBottom31}>
          <Row style={styles.marginBottom11}>
            <Col span={12} style={styles.flexAlignCenter}>
              <Skeleton.Input
                active
                size={18}
                style={{ minWidth: isMobileVersion ? 100 : 150 }}
              />
            </Col>

            <Col span={12} style={styles.flexAlignCenter}>
              <Skeleton.Input
                active
                size={18}
                style={{ minWidth: isMobileVersion ? 100 : 150 }}
              />
            </Col>
          </Row>

          <Row>
            <Col span={12} style={styles.flexAlignCenter}>
              <Skeleton.Input
                active
                size={18}
                style={{ minWidth: isMobileVersion ? 100 : 150 }}
              />
            </Col>

            <Col span={12} style={styles.flexAlignCenter}>
              <Skeleton.Input
                active
                size={18}
                style={{ minWidth: isMobileVersion ? 100 : 150 }}
              />
            </Col>
          </Row>
        </div>

        <div>
          <div style={styles.marginBottom20}>
            <Skeleton.Input
              active
              size={18}
              style={{ minWidth: isMobileVersion ? 75 : 100 }}
            />

            <div
              className="list-member-datemodal"
              style={{ display: confirmUser.length > 0 ? "block" : "none" }}
            >
              <Skeleton.Input active size={18} style={{ minWidth: 150 }} />
            </div>
          </div>

          <div style={styles.marginBottom20}>
            <Skeleton.Input
              active
              size={18}
              style={{ minWidth: isMobileVersion ? 75 : 100 }}
            />
            <div
              className="list-member-datemodal"
              style={{
                display: notConfirmUser.length > 0 ? "block" : "none",
              }}
            >
              <Skeleton.Input active size={18} style={{ minWidth: 150 }} />
            </div>
          </div>

          <div style={styles.marginBottom20}>
            <Skeleton.Input
              active
              size={18}
              style={{ minWidth: isMobileVersion ? 75 : 100 }}
            />
            <div
              className="list-member-datemodal"
              style={{ display: declineUser.length > 0 ? "block" : "none" }}
            >
              <Skeleton.Input active size={18} style={{ minWidth: 150 }} />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Modal
      className={
        isMobileVersion
          ? "modal-detail-date modal-detail-date-mobile"
          : "modal-detail-date"
      }
      open={open}
      closeIcon={
        <div
          style={styles.wrapperClosed(isMobileVersion)}
          id="btn-view-close-detail-calendar"
        >
          <CloseOutlined style={styles.closeIcon} />
        </div>
      }
      width={564}
      onCancel={handleOnCancel}
      transitionName="ant-fade"
      keyboard
      centered
      footer={false}
      style={{ borderRadius: isMobileVersion ? 12 : 24 }}
      styles={{
        header: {
          marginBottom: isMobileVersion ? 30 : 8,
        },
        content: {
          borderRadius: isMobileVersion ? 12 : 24,
        },
      }}
      title={
        data !== undefined && data !== null && loading === false ? (
          <div style={isMobileVersion ? { padding: "0 18px", fontSize: "16px", lineHeight: "18px", color: colorTextTitleMobile } : {}}>
            {data.title}
          </div>
        ) : (
          <Skeleton.Input active size={18} style={{ minWidth: 150 }} />
        )
      }
    >
      {!loading && data !== undefined && data !== null
        ? renderModalContent()
        : renderModalLoading()}
    </Modal>
  );
}

export default ModalDetailEvent;
