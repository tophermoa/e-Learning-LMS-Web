import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Row,
  Form,
  Input,
  Col,
  Alert,
  ConfigProvider,
  Image,
  Modal,
} from "antd";
import EmailIcon from "../../../../../assets/images/svgs/ic_email_forgotpassword.svg";
import useActions from "./hooks/useActions";
import Countdown from "react-countdown";

// color config
import {
  borderInputForgotPassword,
  borderErrorInputForgotPassword,
  textInputForgotPassword,
} from "../../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

const OtpVerification = ({
  isOpenModalVerif,
  username,
  email,
  expiredDate,
  sendDate,
  setExpiredDate,
  setIsOpenModalDetailRewards,
  setIsOpenModalVerif,
  redeemRewardId,
  setRedeemRewardId,
  setOpenOutofstock,
  setRefetchListReward,
  isMobileVersion,
}) => {
  const { t, i18n } = useTranslation();

  const [time, setTime] = useState();

  const renderer = ({ minutes, seconds, completed }) => {
    if (completed) {
      setShowInput(false);
      setShowVerify(false);
      setShowRequest(true);
      setError(
        t("feature.feature_rewards.popup_otp.verification_code_expired"),
      );
      setTime(<span>00:00</span>);
    } else {
      return (
        <span>
          {minutes < 10 ? `0${minutes}` : `${minutes}`}:
          {seconds < 10 ? `0${seconds}` : `${seconds}`}
        </span>
      );
    }
  };

  const countDown = (expired, send) => {
    setTime(
      <Countdown
        date={
          Date.now() + (new Date(expired).getTime() - new Date(send).getTime())
        }
        renderer={renderer}
      />,
    );
  };

  useEffect(() => {
    if (isOpenModalVerif === true) countDown(expiredDate, sendDate);
  }, [isOpenModalVerif]);

  const {
    loading,
    errInput,
    err,
    showInput,
    showRequest,
    showVerify,
    data,
    setData,
    setError,
    setShowInput,
    setShowVerify,
    setShowRequest,
    handleVerifyOTP,
    handleVerifyRequest,
    handlerBackModalMain,
  } = useActions({
    username,
    expiredDate,
    setExpiredDate,
    countDown,
    setIsOpenModalDetailRewards,
    setIsOpenModalVerif,
    redeemRewardId,
    setRedeemRewardId,
    setOpenOutofstock,
    setRefetchListReward,
  });

  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadiusLG: 28,
          fontFamily: "Roboto",
        },
      }}
    >
      <Modal
        className="modal-otp-verification"
        open={isOpenModalVerif}
        maskClosable="false"
        closeIcon={null}
        transitionName="ant-fade"
        width={432}
        centered
        footer={null}
      >
        <div>
          <Card style={styles.allWrapper}>
            <div style={styles.textAlignCenter}>
              <h4 style={styles.verfiyAccountH4(isMobileVersion)}>
                {t("feature.feature_rewards.popup_otp.verify_your")}
              </h4>
              <p style={styles.textNormal}>
                {t("feature.feature_rewards.popup_otp.please_enter_the")}
              </p>
              <Row style={styles.rowUsernameWrapper}>
                <Image
                  src={EmailIcon}
                  preview={false}
                  style={styles.imageEmail}
                />
                <p style={styles.pUsername}>{email}</p>
              </Row>
              <div>
                <p style={styles.textNormal}>
                  {t("feature.feature_rewards.popup_otp.expire_in")}
                </p>
                <span style={styles.spanTime}>{time}</span>
              </div>
            </div>

            {err && (
              <Alert
                message={err}
                type="error"
                className="alert-custom text-center"
                style={{
                  ...styles.alertError,
                  fontSize: isMobileVersion ? 12 : 14,
                }}
              />
            )}

            <Form onFinish={handleVerifyOTP}>
              {showInput ? (
                <Form.Item
                  style={
                    isMobileVersion
                      ? styles.marginBottom24
                      : styles.marginBottom40
                  }
                >
                  <Input
                    type="number"
                    className="form-control"
                    style={{
                      borderRadius: "8px",
                      color: textInputForgotPassword,
                      borderColor: errInput
                        ? borderErrorInputForgotPassword
                        : borderInputForgotPassword,
                      height: isMobileVersion ? 44 : "60px",
                      fontSize: isMobileVersion ? 16 : "24px",
                      letterSpacing: "5px",
                      textAlign: "center",
                      marginTop: "20px",
                    }}
                    id="id-verification-code-reward"
                    placeholder={t(
                      "feature.feature_rewards.popup_otp.verification_code",
                    )}
                    name="verification_code"
                    autoComplete="off"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    onKeyDown={(e) =>
                      ["e", "E", "+", "-", ".", "`", ","].includes(e.key) &&
                      e.preventDefault()
                    }
                  />
                </Form.Item>
              ) : (
                ""
              )}
              <Row
                style={
                  isMobileVersion ? styles.marginTop24 : styles.marginTop32
                }
                wrap={isMobileVersion ? false : true}
                gutter={isMobileVersion ? 12 : 0}
              >
                {isMobileVersion && (
                  <Col span={12}>
                    <Button
                      onClick={handlerBackModalMain}
                      className={"btn-cancel-detail-rewards"}
                      name="btn-back-otp-reward"
                      block
                      style={styles.buttonBackMobile}
                    >
                      {t("feature.feature_rewards.popup_otp.back")}
                    </Button>
                  </Col>
                )}

                <Col span={isMobileVersion ? 12 : 24}>
                  {showVerify && (
                    <Button
                      role="button"
                      name="btn-verify-reward"
                      className="btn btn-sm btn-primary btn-block"
                      style={styles.buttonVerify}
                      htmlType="submit"
                    >
                      {loading ? (
                        <span
                          role="status"
                          aria-hidden="true"
                          className="spinner-border spinner-border-sm ms-2"
                        ></span>
                      ) : (
                        t("feature.feature_rewards.popup_otp.verify")
                      )}
                    </Button>
                  )}
                  {showRequest && (
                    <Button
                      role="button"
                      name="btn-request-otp-reward"
                      className="btn btn-sm btn-primary btn-block"
                      style={styles.buttonReuqestVerif}
                      onClick={handleVerifyRequest}
                    >
                      {loading ? (
                        <span
                          role="status"
                          aria-hidden="true"
                          className="spinner-border spinner-border-sm ms-2"
                        ></span>
                      ) : (
                        t(
                          isMobileVersion
                            ? "feature.feature_rewards.popup_otp.request_verification_code_mobile"
                            : "feature.feature_rewards.popup_otp.request_verification_code",
                        )
                      )}
                    </Button>
                  )}
                </Col>
                {!isMobileVersion && (
                  <Col span={24} style={styles.wrapperButtonBack}>
                    <div
                      name="btn-back-otp-reward"
                      className="btn-link box-shadow-0"
                      style={styles.buttonBackStyle}
                      onClick={handlerBackModalMain}
                    >
                      {t("feature.feature_rewards.popup_otp.back")}
                    </div>
                  </Col>
                )}
              </Row>
            </Form>
          </Card>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default OtpVerification;
