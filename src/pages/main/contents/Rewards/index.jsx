import React, { useEffect, useState } from "react";
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";
import {
  ConfigProvider,
  Row,
  Col,
  Image,
  Card,
  Button,
  Flex,
  Modal,
  Divider,
} from "antd";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RightOutlined, WarningFilled } from "@ant-design/icons";
import { Loader } from "../../../../components/Loader";
import OtpVerification from "./verification/OtpVerification";
import ModalEarnRewards from "../../../../components/ModalEarnRewards";
import ModalRewardUnavailable from "./verification/ModalRewardUnavailable";

// import styles
import styles from "./styles";
import { textUserPhoto } from "../../../../config/constant/color/index";
import defaultImage from "../../../../assets/images/png/general/img_thumb_default.png";
import Package from "../../../../assets/images/svgs/ic_package_rewards.svg";
import TagPoints from "../../../../assets/images/svgs/ic_tagpoints_reward.svg";
import EmptyRewards from "../../../../assets/images/svgs/ic_empty_rewards.svg";
import Learningpoints from "../../../../assets/images/svgs/ic_learningpoints_programdesc.svg";
import IRedeemHistory from "../../../../assets/images/svgs/ic_redeem_history.svg";

// color config
import {
  ColorPrimary,
  ColorSecondary,
  colorAlertRedDark,
  iconGeneralBackground,
  colorTextDesc,
} from "../../../../config/constant/color/index";
import useActions from "./hooks/useActions";

// for translate
import { useTranslation } from "react-i18next";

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

const Rewards = ({ isMobileVersion, isScallingVersion }) => {
  const { t, i18n } = useTranslation();
  const screens = useBreakpoint();

  const currBalance = useSelector((state) => state.rewards.currBalance);
  const HomeTitleText = "Rewards";
  const [isOpenModalDetailRewards, setIsOpenModalDetailRewards] =
    useState(false);
  const [isOpenModalVerif, setIsOpenModalVerif] = useState(false);
  const [redeemRewardId, setRedeemRewardId] = useState(null);

  const [loadingClickRedeem, setLoadingClickRedeem] = useState(false);

  const [expiredDate, setExpiredDate] = useState("");
  const [sendDate, setSendDate] = useState("");
  const [descReward, setDescReward] = useState("");

  const {
    loadingRewards,
    listDataRewards,
    fetchDetailRewards,
    loadingDetailRewards,
    detailRewards,
    fetchUserProfileReward,
    userDataReward,
    userDataDetail,
    setRefetchListReward,
    openOutofstock,
    setOpenOutofstock,
  } = useActions(
    setIsOpenModalDetailRewards,
    setExpiredDate,
    setSendDate,
    setIsOpenModalVerif,
    setLoadingClickRedeem,
    redeemRewardId,
  );

  const numberWithDot = (x) => {
    if (x !== null && x !== undefined) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
  };

  const clickListRedeem = (reward_id) => {
    fetchDetailRewards(reward_id);
    setRedeemRewardId(reward_id);
  };

  const redeemAction = () => {
    fetchUserProfileReward();
  };

  const zoomImageFunc = () => {
    if (document.querySelector(".modal-detail-rewards") !== undefined) {
      let form = document.querySelector(".modal-detail-rewards");

      form.onmousemove = function (e) {
        e.target.style.setProperty(
          "--x",
          (100 * e.offsetX) / e.target.offsetWidth + "%",
        );
        e.target.style.setProperty(
          "--y",
          (100 * e.offsetY) / e.target.offsetHeight + "%",
        );
      };
    } else {
      zoomImageFunc();
    }
  };

  const styleEmptyState = {
    display: "flex",
    flexDirection: "column",
    height: "100%",
  };

  const styleNotEmptyState = {
    padding: 0,
  };

  const convertEnter = (desc) => {
    const replacer = desc.replace(/(?:\r\n|\r|\n)/g, "\n");

    setDescReward(replacer);
  };

  useEffect(() => {
    if (loadingDetailRewards === false) convertEnter(detailRewards.description);
  }, [loadingDetailRewards]);

  useEffect(() => {
    if (isOpenModalDetailRewards === true) zoomImageFunc();
  }, [isOpenModalDetailRewards]);

  return (
    <div
      style={listDataRewards.length > 0 ? styleNotEmptyState : styleEmptyState}
    >
      <ConfigProvider
        theme={{
          token: styles.themeToken,
        }}
      >
        <Row
          align={"top"}
          className="row-header-rewards"
          style={{
            ...styles.topSection(isMobileVersion),
            height:
              listDataRewards.length > 0 && !isMobileVersion ? 136 : "auto",
          }}
        >
          <Col span={isMobileVersion ? 20 : 12}>
            <h2
              style={styles.topSectionTitle(isMobileVersion)}
              text-title="text-title-rewards"
            >
              {t("feature.feature_rewards.anchor.header.exciting_rewards")}
            </h2>

            {isMobileVersion && (
              <div
                name="square-current-balance-rewards"
                style={{
                  ...styles.topSectionCurrentBalanceRewardSquare,
                  gap: 6,
                }}
              >
                <div style={{ fontSize: isMobileVersion ? 14 : 16 }}>
                  {t("feature.feature_rewards.anchor.header.current_balance")}
                </div>
                <div
                  style={{
                    fontSize: isMobileVersion ? 14 : 16,
                    fontWeight: 500,
                    display: isMobileVersion && "flex",
                    alignItems: isMobileVersion && "center",
                    gap: isMobileVersion && 3,
                  }}
                >
                  <img
                    src={Learningpoints}
                    style={{
                      width: 18,
                      height: 18,
                    }}
                    alt="Learning Points"
                  />{" "}
                  <span style={{ fontSize: 14 }}>
                    {numberWithDot(currBalance)}{" "}
                  </span>
                  {/* <span>
                    {t("feature.feature_rewards.anchor.header.points")}
                  </span> */}
                </div>
              </div>
            )}
          </Col>

          <Col
            span={isMobileVersion ? 4 : 12}
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            {!isMobileVersion && (
              <div
                className="current-balance-rewards"
                name="square-current-balance-rewards"
                style={{
                  ...styles.topSectionCurrentBalanceRewardSquare,
                  justifyContent: "space-between",
                  padding: "14px 20px",
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 500 }}>
                  {t("feature.feature_rewards.anchor.header.current_balance")}
                </div>
                <div style={{ fontSize: 22, fontWeight: 500 }}>
                  {numberWithDot(currBalance)}{" "}
                  {t("feature.feature_rewards.anchor.header.points")}
                </div>
              </div>
            )}

            <Link
              className={
                isMobileVersion ? "redeem-rewards-mobile" : "redeem-rewards"
              }
              name="btn-redeem-history-rewards"
              style={isMobileVersion ? {} : styles.topSectionHistoryButton}
              to={`/rewards/history`}
            >
              {isMobileVersion ? (
                <img
                  src={IRedeemHistory}
                  style={{
                    width: 44,
                    height: 44,
                  }}
                  alt="Redeem History"
                />
              ) : (
                <>
                  <div style={{ fontSize: 16, fontWeight: 500 }}>
                    {t("feature.feature_rewards.anchor.header.redeem_history")}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 500 }}>
                    <RightOutlined />
                  </div>
                </>
              )}
            </Link>
          </Col>
        </Row>

        <Row
          className="flex-reward-list"
          style={{
            padding: isMobileVersion ? "0 18px" : "0 40px",
            marginBottom: 40,
            marginTop: listDataRewards.length > 0 ? "-57px" : 0,
            height: listDataRewards.length > 0 ? "auto" : "100%",
          }}
        >
          {loadingRewards ? (
            <Loader />
          ) : (
            <Flex
              className="h-100 w-100"
              wrap="wrap"
              gap="middle"
              justify={isMobileVersion ? "center" : "start"}
            >
              {listDataRewards && listDataRewards.length > 0 ? (
                listDataRewards &&
                listDataRewards.map(
                  (item, index) =>
                    item.availability > 0 && (
                      <Card
                        data-id={index}
                        key={index}
                        onClick={() =>
                          isMobileVersion && clickListRedeem(item.id)
                        }
                        style={isMobileVersion && { width: "47%" }}
                        styles={{ body: styles.cardBodyStyle(isMobileVersion) }}
                        variant="borderless"
                      >
                        <div className="img-product">
                          <Image
                            preview={false}
                            width={isMobileVersion ? "100%" : 228}
                            height={screens.xs ? 115 : 156}
                            src={item.image}
                            fallback={defaultImage}
                            style={styles.cardImage}
                            alt="Image Product"
                          />
                        </div>

                        <div
                          className="footer-product"
                          style={{ padding: isMobileVersion ? 8 : 14 }}
                        >
                          <div
                            className="title-product"
                            style={styles.cardTitle(isMobileVersion)}
                          >
                            <div
                              className="break-dots-second-line"
                              style={
                                isMobileVersion
                                  ? styles.cardTitleBreakDotsSecondLineMobile
                                  : styles.cardTitleBreakDotsSecondLine
                              }
                            >
                              {item.title}
                            </div>
                          </div>

                          <div
                            className="note-product"
                            style={styles.cardPointsContainer(isMobileVersion)}
                          >
                            <div
                              className="points-needed"
                              style={
                                isMobileVersion
                                  ? styles.cardPointsAndQtyMobile
                                  : styles.cardPointsAndQty
                              }
                            >
                              <div style={{ marginRight: 6 }}>
                                <img
                                  src={TagPoints}
                                  style={{ width: 18, height: 18 }}
                                  alt="Learning Points"
                                />
                              </div>

                              <div
                                style={{
                                  fontSize: 12,
                                  fontWeight: 500,
                                  color: isMobileVersion && "#292929",
                                  lineHeight: isMobileVersion && "14px",
                                }}
                              >
                                {numberWithDot(parseInt(item.point))}{" "}
                                {t(
                                  "feature.feature_rewards.anchor.main_content.points",
                                )}
                              </div>
                            </div>

                            <div
                              className="qty-product"
                              style={styles.cardPointsAndQty}
                            >
                              <div style={{ marginRight: 6 }}>
                                <img
                                  src={Package}
                                  style={{ width: 18, height: 18 }}
                                  alt="Package"
                                />
                              </div>

                              <div
                                style={{
                                  fontSize: 12,
                                  fontWeight: 500,
                                  color: isMobileVersion && "#292929",
                                  lineHeight: isMobileVersion && "14px",
                                }}
                              >
                                {item.availability}{" "}
                                {t(
                                  "feature.feature_rewards.anchor.main_content.available",
                                )}
                              </div>
                            </div>
                          </div>

                          {!isMobileVersion && (
                            <div>
                              <Button
                                onClick={() => clickListRedeem(item.id)}
                                className={"btn-redeem-rewards"}
                                name="btn-redeem-rewards"
                                data-index={index}
                                block
                                style={{
                                  background: ColorPrimary,
                                  color: "#FFFFFF",
                                  borderColor: ColorPrimary,
                                  borderRadius: "8px",
                                  fontSize: "12px",
                                  height: "29px",
                                }}
                              >
                                {t(
                                  "feature.feature_rewards.anchor.main_content.redeem",
                                )}
                              </Button>
                            </div>
                          )}
                        </div>
                      </Card>
                    ),
                )
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <div style={{ marginBottom: 23 }}>
                    <img
                      src={EmptyRewards}
                      style={{ width: 159, height: 135 }}
                      alt="Empty State Rewards"
                    />
                  </div>
                  <div
                    style={{
                      lineHeight: "normal",
                      fontSize: 14,
                      fontWeight: 500,
                      color: colorTextDesc,
                    }}
                  >
                    {t(
                      "feature.feature_rewards.emtpy_state.rewards_not_available",
                    )}
                  </div>
                </div>
              )}
            </Flex>
          )}
        </Row>

        <Modal
          centered
          className="modal-detail-rewards"
          closeIcon={false}
          footer={false}
          keyboard
          maskClosable={false}
          onCancel={() => {
            setIsOpenModalDetailRewards(false);
          }}
          open={isOpenModalDetailRewards}
          style={{ borderRadius: 16 }}
          transitionName="ant-fade"
          width={
            isMobileVersion
              ? isScallingVersion
                ? `${480 * 0.9}px`
                : "90%"
              : 809
          }
        >
          {
            <Row style={styles.modalDetailReward(isMobileVersion)}>
              <Col
                span={isMobileVersion ? 24 : "none"}
                style={
                  !isMobileVersion
                    ? { width: 353 }
                    : {
                        maxHeight: "425px",
                        minHeight: "405px",
                        height: "auto",
                        overflowY: "auto",
                        whiteSpace: "pre-wrap",
                        padding: 18,
                      }
                }
              >
                <Image
                  className="image-detail-product"
                  preview={false}
                  width={isMobileVersion ? "100%" : 353}
                  height={isMobileVersion ? 218 : 243}
                  src={
                    isOpenModalDetailRewards === true
                      ? detailRewards.image
                      : defaultImage
                  }
                  fallback={defaultImage}
                  style={{ objectFit: "cover" }}
                  alt="Image Detail Product"
                />
                {isMobileVersion && (
                  <>
                    <div style={styles.modalDetailRewardTitle(isMobileVersion)}>
                      {isOpenModalDetailRewards === true && detailRewards.title}
                    </div>
                    <div style={styles.modalDetailRewardDesc(isMobileVersion)}>
                      <div
                        style={{
                          fontSize: isMobileVersion ? 14 : 12,
                          color: colorTextDesc,
                        }}
                      >
                        {isOpenModalDetailRewards === true && descReward}
                      </div>
                    </div>
                  </>
                )}
              </Col>

              <Col
                span={isMobileVersion ? 24 : "none"}
                style={!isMobileVersion ? { width: 353 } : { padding: 18 }}
              >
                {!isMobileVersion && (
                  <>
                    <div style={styles.modalDetailRewardTitle(isMobileVersion)}>
                      {isOpenModalDetailRewards === true && detailRewards.title}
                    </div>

                    <div style={styles.modalDetailRewardDesc(isMobileVersion)}>
                      <div
                        style={{
                          fontSize: isMobileVersion ? 14 : 12,
                          color: colorTextDesc,
                        }}
                      >
                        {isOpenModalDetailRewards === true && descReward}
                      </div>
                    </div>
                  </>
                )}

                {!isMobileVersion && <Divider style={{ margin: "20px 0" }} />}

                <div
                  className="calculation-point"
                  style={styles.modalDetailRewardCalculationPoint(
                    isMobileVersion,
                  )}
                >
                  <div
                    style={styles.modalDetailRewardCalculationPointChildSection}
                  >
                    <div style={{ fontSize: 12, color: colorTextDesc }}>
                      {t(
                        "feature.feature_rewards.popup_detail_reward.current_balance",
                      )}
                    </div>

                    <div style={{ fontSize: 14, fontWeight: 500 }}>
                      {numberWithDot(currBalance)}{" "}
                      {t("feature.feature_rewards.popup_detail_reward.points")}
                    </div>
                  </div>

                  <div
                    style={styles.modalDetailRewardCalculationPointChildSection}
                  >
                    <div style={{ fontSize: 12, color: colorTextDesc }}>
                      {t(
                        "feature.feature_rewards.popup_detail_reward.redeem_with",
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: colorAlertRedDark,
                      }}
                    >
                      {isOpenModalDetailRewards === true && (
                        <>
                          -{numberWithDot(detailRewards.point)}{" "}
                          {t(
                            "feature.feature_rewards.popup_detail_reward.points",
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div
                    style={styles.modalDetailRewardCalculationPointChildSection}
                  >
                    {isOpenModalDetailRewards === true && (
                      <>
                        <div
                          className="enough-point"
                          style={{
                            display:
                              parseInt(currBalance) -
                                parseInt(detailRewards.point) <
                              0
                                ? "none"
                                : "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            width: "100%",
                            alignItems: "center",
                          }}
                        >
                          <div style={{ fontSize: 12, color: colorTextDesc }}>
                            {t(
                              "feature.feature_rewards.popup_detail_reward.new_balance",
                            )}
                          </div>

                          <div style={{ fontSize: 14, fontWeight: 500 }}>
                            {numberWithDot(
                              parseInt(currBalance) -
                                parseInt(detailRewards.point),
                            )}{" "}
                            {t(
                              "feature.feature_rewards.popup_detail_reward.points",
                            )}
                          </div>
                        </div>

                        <div
                          className="not-enough-point"
                          style={{
                            display:
                              parseInt(currBalance) -
                                parseInt(detailRewards.point) <
                              0
                                ? "flex"
                                : "none",
                            alignItems: "center",
                            marginLeft: "auto",
                            marginRight: 0,
                          }}
                        >
                          <div>
                            <WarningFilled
                              style={{ fontSize: 14, color: colorAlertRedDark }}
                            />
                          </div>

                          <div
                            style={
                              styles.modalDetailRewardCalculationPointNotEnough
                            }
                          >
                            {t(
                              "feature.feature_rewards.popup_detail_reward.not_enough_points",
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: isMobileVersion ? 12 : 0,
                  }}
                >
                  <Button
                    onClick={() => setIsOpenModalDetailRewards(false)}
                    className={"btn-cancel-detail-rewards"}
                    name="btn-cancel-rewards"
                    block
                    style={{
                      ...styles.modalDetailRewardButtonSecondary,
                      ...styles.modalDetailRewardBaseButtonSize(
                        isMobileVersion,
                      ),
                    }}
                  >
                    {t("feature.feature_rewards.popup_detail_reward.cancel")}
                  </Button>

                  {isOpenModalDetailRewards === true &&
                  parseInt(currBalance) - parseInt(detailRewards.point) < 0 ? (
                    <Button
                      className={"btn-redeem-detail-rewards-disabled"}
                      block
                      style={{
                        ...styles.modalDetailRewardButtonPrimary,
                        ...styles.modalDetailRewardBaseButtonSize(
                          isMobileVersion,
                        ),
                      }}
                    >
                      {t("feature.feature_rewards.popup_detail_reward.redeem")}
                    </Button>
                  ) : (
                    <Button
                      onClick={() => redeemAction()}
                      className={"btn-redeem-detail-rewards"}
                      name="btn-redeem-detail-rewards"
                      block
                      style={{
                        ...styles.modalDetailRewardButtonPrimary,
                        ...styles.modalDetailRewardBaseButtonSize(
                          isMobileVersion,
                        ),
                      }}
                    >
                      {loadingClickRedeem ? (
                        <span
                          role="status"
                          aria-hidden="true"
                          className="spinner-border spinner-border-sm ms-2"
                        ></span>
                      ) : (
                        t("feature.feature_rewards.popup_detail_reward.redeem")
                      )}
                    </Button>
                  )}
                </div>
              </Col>
            </Row>
          }
        </Modal>

        <OtpVerification
          isOpenModalVerif={isOpenModalVerif}
          username={userDataDetail.username}
          email={userDataDetail.email}
          expiredDate={expiredDate}
          sendDate={sendDate}
          setExpiredDate={setExpiredDate}
          setIsOpenModalDetailRewards={setIsOpenModalDetailRewards}
          setIsOpenModalVerif={setIsOpenModalVerif}
          redeemRewardId={redeemRewardId}
          setRedeemRewardId={setRedeemRewardId}
          setOpenOutofstock={setOpenOutofstock}
          setRefetchListReward={setRefetchListReward}
          isMobileVersion={isMobileVersion}
        />

        <ModalEarnRewards
          setRefetchListReward={setRefetchListReward}
          isMobileVersion={isMobileVersion}
          isScallingVersion={isScallingVersion}
        />

        <ModalRewardUnavailable
          openOutofstock={openOutofstock}
          setOpenOutofstock={setOpenOutofstock}
          setRefetchListReward={setRefetchListReward}
          isMobileVersion={isMobileVersion}
          isScallingVersion={isScallingVersion}
        />
      </ConfigProvider>
    </div>
  );
};

export default Rewards;
