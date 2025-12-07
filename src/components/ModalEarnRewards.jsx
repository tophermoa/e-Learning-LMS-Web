import React, { useEffect, useState } from "react";
import {
  ConfigProvider,
  Modal,
  Button,
  Form,
  Input,
  Image,
  Row,
  Col,
  Rate,
  Alert,
  notification,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setOpenModalEarnReward,
  setDataRedeemReward,
  setIsOpenSnack,
  setSnackMessage,
  setIsCopy,
  setSnackBarTime,
  setRefetchBalanceProfile,
} from "../redux/features/rewards/rewardsSlice";

// for translate
import { useTranslation } from "react-i18next";

import ICLightBehind from "../assets/images/svgs/ic_lightrotatebadges_popuprewardrating.svg";
import ICPoints from "../assets/images/svgs/ic_learningpoints_programdesc.svg";
import ICCopy from "../assets/images/svgs/ic_copy_rewards.svg";
import imageHeaderEN from "../assets/images/png/components/img_header_reward_EN.png";
import imageHeaderID from "../assets/images/png/components/img_header_reward_ID.png";

import {
  backgroundCard,
  ColorSecondary,
  ColorPrimary,
} from "../config/constant/color/index";

const ModalEarnRewards = ({
  setRefetchListReward,
  isMobileVersion,
  isScallingVersion,
}) => {
  const { t, i18n } = useTranslation();
  const isOpenModalEarnReward = useSelector(
    (state) => state.rewards.isOpenModalEarnReward,
  );
  const objDataRedeemReward = useSelector(
    (state) => state.rewards.objDataRedeemReward,
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const copyToClipboard = () => {
    var copyText = document.getElementById("code-redeem");

    copyText.select();
    copyText.setSelectionRange(0, 99999); // For mobile devices

    navigator.clipboard.writeText(copyText.value);
    dispatch(setIsCopy(true));
    dispatch(
      setSnackMessage(
        t("feature.feature_rewards.popup_earn_rewards.redeem_code_copied"),
      ),
    );
    dispatch(setIsOpenSnack(true));
    dispatch(setSnackBarTime(3000));
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          borderRadiusLG: 16,
        },
      }}
    >
      <Modal
        open={isOpenModalEarnReward}
        maskClosable="false"
        closeIcon={null}
        transitionName="ant-fade"
        width={
          isMobileVersion ? (isScallingVersion ? `${420 * 0.9}px` : "90%") : 422
        }
        centered
        footer={null}
      >
        <div className="body-modal-earn-rewards" style={{ borderRadius: 16 }}>
          <div>
            <Image
              preview={false}
              style={{
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                position: "relative",
                zIndex: 99,
              }}
              src={i18n.language === "en" ? imageHeaderEN : imageHeaderID}
            />
          </div>
          <div
            className="popup-earn-product-rewards"
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 22,
            }}
          >
            <div
              style={{ width: 307, textAlign: "center", marginTop: "-40px" }}
            >
              <Image
                className="light-behind"
                preview={false}
                width={270}
                height={270}
                src={ICLightBehind}
                fallback={ICLightBehind}
                alt="Light"
              />
              <Image
                className="popup-earn-product-rewards-get"
                preview={false}
                width={120}
                height={120}
                src={objDataRedeemReward.image}
                fallback={ICPoints}
                style={{ objectFit: "cover" }}
                alt="Product Get"
              />
            </div>
          </div>
          <div
            style={{
              textAlign: "center",
              paddingBottom: 20,
              zIndex: 99,
              position: "relative",
            }}
          >
            <div
              style={{ fontSize: 12, fontWeight: 500, color: backgroundCard }}
            >
              {t("feature.feature_rewards.popup_earn_rewards.save_code")}
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 30,
              }}
            >
              <div
                style={{
                  fontSize: isMobileVersion ? 24 : 32,
                  fontWeight: "bold",
                  color: backgroundCard,
                  marginRight: 6,
                }}
              >
                {isMobileVersion
                  ? `#${objDataRedeemReward.redeem_code}`
                  : objDataRedeemReward.redeem_code}
                <div style={{ display: "none" }}>
                  <input
                    type="text"
                    value={objDataRedeemReward.redeem_code}
                    readOnly
                    id="code-redeem"
                  />
                </div>
              </div>
              <div>
                <div
                  className="copy-icon-wrapper"
                  style={{
                    padding: "0 6px 2px 6px",
                    background: ColorSecondary,
                    border: "1px solid " + ColorPrimary,
                    borderRadius: 6,
                  }}
                >
                  <Image
                    className="copy-icon"
                    name="btn-copy-code-rewards"
                    width={12}
                    height={12}
                    preview={false}
                    src={ICCopy}
                    alt="icon copy"
                    onClick={() => copyToClipboard()}
                  />
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0 18px",
              }}
            >
              <Button
                className={"btn-history-modal-earn-rewards"}
                name="btn-history-modal-earn-rewards"
                onClick={() => {
                  dispatch(setOpenModalEarnReward(false));
                  navigate("/rewards/history");
                  dispatch(setRefetchBalanceProfile(true));
                }}
                block
                style={{
                  background: ColorSecondary,
                  color: ColorPrimary,
                  borderColor: ColorPrimary,
                  borderRadius: 6,
                  fontSize: 14,
                  height: isMobileVersion ? 40 : 48,
                  width: 184,
                  fontWeight: 500,
                }}
              >
                {t("feature.feature_rewards.popup_earn_rewards.history")}
              </Button>
              <Button
                onClick={() => {
                  setRefetchListReward(true);
                  dispatch(
                    setDataRedeemReward({
                      id: null,
                      title: "",
                      image: "",
                      redeem_code: "",
                    }),
                  );
                  dispatch(setOpenModalEarnReward(false));
                  dispatch(setRefetchBalanceProfile(true));
                }}
                className={"btn-close-modal-earn-rewards"}
                name="btn-close-modal-earn-rewards"
                block
                style={{
                  background: ColorPrimary,
                  color: "#FFFFFF",
                  borderColor: ColorPrimary,
                  borderRadius: 6,
                  fontSize: 14,
                  height: isMobileVersion ? 40 : 48,
                  width: 184,
                  fontWeight: 500,
                  marginLeft: 12,
                }}
              >
                {t("feature.feature_rewards.popup_earn_rewards.close")}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default ModalEarnRewards;
