import { useState } from "react";
import { Modal, Image, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import moment from "moment";

// for translate
import { useTranslation } from "react-i18next";

// color config
import {
  textTitleProfile,
  textDescProfile,
  colorCloseIconProfile,
  ColorPrimary,
} from "../../../../../../../../../../../../config/constant/color/index";

import badges_example from "../../../../../../../../../../../../assets/images/svgs/ic_badges_certificate.svg";

import HorizontalCard from "../../HorizontalCard";
import SectionTitleMobile from "../../../../../../../../elements/SectionTitleMobile";
import ModalListItemCert from "../../ModalListItemCert";

function BadgesSection({ achievements, isScallingVersion }) {
  const { t, i18n } = useTranslation();

  const [openModalList, setOpenModalList] = useState(false);
  const [isOpenBadges, setIsOpenBadges] = useState(false);
  const [imgBadgesPopup, setImgBadgesPopup] = useState();
  const [dateBadgesPopup, setDateBadgesPopup] = useState();
  const [badgesNamePopup, setBadgesNamePopup] = useState();
  const [fromModuleBadgesPopup, setFromModuleBadgesPopup] = useState();

  const dataLimit = 2;
  const localeDate = i18n.language === "en" ? "en" : "id";

  const openDetailModal = (item) => {
    setImgBadgesPopup(item.logo);
    setDateBadgesPopup(
      moment(item.created_at).locale(localeDate).format("DD MMM YYYY"),
    );
    setFromModuleBadgesPopup(item.module);
    setBadgesNamePopup(item.name);
    setIsOpenBadges(true);
  };

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <SectionTitleMobile
          data={achievements}
          title={t("feature.feature_tm.badges")}
          onClick={() => setOpenModalList(true)}
          buttonText={t("feature.feature_tm.more")}
          description={
            achievements.length > 0
              ? ""
              : t("feature.feature_tm.no_badges_acquired")
          }
        />

        <div>
          {achievements.map((data, i) => {
            if (i >= dataLimit) return;

            return (
              <HorizontalCard
                key={`achievements-${i}`}
                thumbnail={data.logo}
                title={data.name}
                earned={data.created_at}
                moduleBadge={data.module}
                thumbnailBadge
                isScallingVersion={isScallingVersion}
                onClick={() => openDetailModal(data)}
              />
            );
          })}
        </div>
      </div>

      <ModalListItemCert
        data={achievements}
        onClose={() => setOpenModalList(false)}
        open={openModalList}
        type={"badge"}
        isScallingVersion={isScallingVersion}
        title={`${t("feature.feature_tm.badges")} (${
          achievements?.length || 0
        })`}
        emptyMessage={t("feature.feature_tm.no_badges_acquired")}
        onClickItem={openDetailModal}
      />

      <Modal
        zIndex={1010}
        className="modal-badges"
        open={isOpenBadges}
        maskClosable={false}
        transitionName="ant-fade"
        width={isScallingVersion ? `${480 * 0.9}px` : "90%"}
        keyboard
        centered
        footer={null}
        closeIcon={null}
        style={{ textAlign: "center" }}
      >
        <div style={{ padding: 18, textAlign: "center" }}>
          <Image
            width={124}
            height={124}
            preview={false}
            src={imgBadgesPopup}
            fallback={badges_example}
          />

          <div
            style={{
              fontWeight: "500",
              fontSize: 14,
              lineHeight: "16px",
              color: textTitleProfile,
              margin: "12px 0",
            }}
          >
            {badgesNamePopup}
          </div>

          <div>
            <div
              style={{
                color: textDescProfile,
                fontSize: 12,
                lineHeight: "16px",
                fontWeight: "400",
              }}
            >
              {t("feature.feature_profile.sec_badges.earned_on_badges")}{" "}
              <span style={{ fontWeight: "500", color: textTitleProfile }}>
                {dateBadgesPopup}
              </span>
            </div>
            <div
              style={{
                color: textDescProfile,
                fontSize: 12,
                lineHeight: "16px",
                fontWeight: "400",
              }}
            >
              {t("feature.feature_profile.sec_badges.from_badges")}{" "}
              <span style={{ fontWeight: "500", color: textTitleProfile }}>
                {fromModuleBadgesPopup}
              </span>
            </div>
          </div>

          <Button
            style={{
              background: ColorPrimary,
              color: "#FFFFFF",
              borderColor: "unset",
              width: "100%",
              padding: 12,
              height: "auto",
              marginTop: 24,
              lineHeight: "16px",
              fontWeight: "500",
            }}
            onClick={() => setIsOpenBadges(false)}
          >
            {t("feature.feature_tm.close")}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default BadgesSection;
