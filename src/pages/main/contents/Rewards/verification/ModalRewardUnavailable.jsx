import React from "react";
import { Modal, Button, ConfigProvider, Image } from "antd";
import { useNavigate } from "react-router-dom";
import { CheckCircleFilled } from "@ant-design/icons";
import Outofstock from "../../../../../assets/images/svgs/ic_outofstock_reward.svg";

// for translate
import { useTranslation } from "react-i18next";

// color config
import {
  textTitleHome,
  checkCircleIcon,
} from "../../../../../config/constant/color/index";

const ModalRewardUnavailable = ({
  openOutofstock,
  setOpenOutofstock,
  setRefetchListReward,
  isMobileVersion,
  isScallingVersion,
}) => {
  const { t, i18n } = useTranslation();

  const onClickOK = () => {
    setRefetchListReward(true);
    setOpenOutofstock(false);
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Modal: {
            borderRadiusLG: "24px",
          },
        },
        token: {
          fontFamily: "Roboto",
        },
      }}
    >
      <Modal
        open={openOutofstock}
        maskClosable="false"
        closeIcon={false}
        width={
          isMobileVersion ? (isScallingVersion ? `${420 * 0.9}px` : "90%") : 420
        }
        centered
        footer={null}
      >
        <div style={{ textAlign: "center", padding: "32px" }}>
          <Image
            preview={false}
            src={Outofstock}
            width={isMobileVersion ? 76 : 96}
            fallback={Outofstock}
          />
          <div
            style={{
              fontSize: isMobileVersion ? 16 : "22px",
              color: textTitleHome,
              fontWeight: "500",
              marginTop: isMobileVersion ? 16 : 0,
              marginBottom: isMobileVersion ? 12 : 0,
            }}
          >
            {t("feature.feature_rewards.popup_oot.reward_out_of_stock")}
          </div>
          <p style={{ color: textTitleHome, fontSize: 14 }}>
            {t("feature.feature_rewards.popup_oot.late_claim")}
            <br />
            {t("feature.feature_rewards.popup_oot.someone_already")}
          </p>

          <Button
            className="btn btn-sm btn-primary btn-block"
            style={{
              borderRadius: "6px",
              border: "none",
              fontWeight: "500",
              marginTop: isMobileVersion ? 18 : "30px",
              height: isMobileVersion ? 40 : "48px",
            }}
            name="btn-ok-change-password"
            onClick={() => onClickOK()}
          >
            {t("feature.feature_rewards.popup_oot.ok")}
          </Button>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default ModalRewardUnavailable;
