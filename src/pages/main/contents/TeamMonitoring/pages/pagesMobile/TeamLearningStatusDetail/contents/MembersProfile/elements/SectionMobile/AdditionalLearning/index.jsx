import { Modal, Image, Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";

// for translate
import { useTranslation } from "react-i18next";

// color config
import {
  textTitleProfile,
  textDescProfile,
  colorCloseIconProfile,
  ColorPrimary,
} from "../../../../../../../../../../../../config/constant/color/index";

import ModalModuleDesc from "../../../../../../../../../../../../components/ModalModuleDesc";
import defaultImage from "../../../../../../../../../../../../assets/images/png/general/img_thumb_default.png";

import HorizontalCard from "../../HorizontalCard";
import SectionTitleMobile from "../../../../../../../../elements/SectionTitleMobile";
import { useState } from "react";
import ModalListItemCert from "../../ModalListItemCert";

function AdditionalLearning({
  additional,
  isScallingVersion,
  isMobileVersion,
}) {
  const { t } = useTranslation();

  const [openModal, setOpenModal] = useState(false);
  const [modalModule, setModalModule] = useState(false);
  const [modalModuleItem, setModalModuleItem] = useState([]);
  const dataLimit = 2;

  return (
    <>
      <div>
        <SectionTitleMobile
          data={additional}
          title={t("feature.feature_tm.additional_learning")}
          onClick={() => setOpenModal(true)}
          buttonText={t("feature.feature_tm.more")}
          description={
            additional.length > 0
              ? t("feature.feature_tm.show_all_completed_modules")
              : t("feature.feature_tm.not_completed_any_module")
          }
        />

        <div>
          {additional.map((data, i) => {
            if (i >= dataLimit) return;

            return (
              <HorizontalCard
                earned={data.completed_date}
                key={`additional-${i}`}
                program={data.journey_name}
                thumbnail={data.thumbnail}
                title={data.module_name}
                isScallingVersion={isScallingVersion}
                onClick={() => {
                  setModalModuleItem(data);
                  setModalModule(true);
                }}
              />
            );
          })}
        </div>
      </div>

      <ModalListItemCert
        data={additional}
        onClickItem={(item) => {
          setModalModuleItem(item);
          setModalModule(!modalModule);
        }}
        onClose={() => setOpenModal(false)}
        open={openModal}
        type={"additional"}
        isScallingVersion={isScallingVersion}
        title={`${t("feature.feature_tm.additional_learning")} (${
          additional?.length || 0
        })`}
        emptyMessage={t("feature.feature_tm.not_completed_any_module")}
      />

      <Modal
        zIndex={1010}
        className="modal-module-desc"
        open={modalModule}
        maskClosable={false}
        transitionName="ant-fade"
        width={isScallingVersion ? `${480 * 0.9}px` : "90%"}
        keyboard
        centered
        footer={null}
        style={{ borderRadius: "32px" }}
        closeIcon={null}
        styles={{
          body: {
            maxHeight: "95vh",
          },
        }}
      >
        <div style={{ padding: 18 }}>
          <div
            style={{
              lineHeight: "1.4",
            }}
          >
            <ModalModuleDesc
              isMobileVersion={isMobileVersion}
              wraperStyle={null}
              rowImageStyle={{ width: "100%" }}
              thumbnail={
                <Image
                  width={"100%"}
                  height={238}
                  style={{ borderRadius: "8px", objectFit: "cover" }}
                  src={modalModuleItem.thumbnail}
                  preview={false}
                  fallback={defaultImage}
                  alt="Module Thumbnail"
                />
              }
              divRightStyle={{ marginTop: 12, flex: 1 }}
              pModuleStyle={{
                fontSize: "10px",
                marginBottom: "6px",
                color: textDescProfile,
              }}
              titleModuleDescStyle={{
                fontSize: "18px",
                fontWeight: "500",
                color: textTitleProfile,
              }}
              moduleName={modalModuleItem.module_name}
              rowBottomFirstStyle={{
                marginTop: "6px",
                marginBottom: 12,
                display: "flex",
                // alignItems: "flex-end",
                alignItems: "center",
                fontSize: 12,
              }}
              rowBottomSecondStyle={{
                marginTop: "6px",
                marginBottom: 12,
                marginLeft: "20px",
                display: "flex",
                // alignItems: "flex-end",
                alignItems: "center",
                fontSize: 12,
              }}
              pointImageWidth={16}
              totalPoint={
                modalModuleItem.point !== null &&
                modalModuleItem.point !== undefined ? (
                  parseInt(modalModuleItem.point) < 2 ? (
                    <span
                      style={{
                        color: textTitleProfile,
                        fontWeight: "500",
                        margin: "0 5px",
                        lineHeight: "normal",
                        marginTop: "2px",
                      }}
                    >
                      {modalModuleItem.point}{" "}
                      {t("feature.feature_tm.point_earned")}
                    </span>
                  ) : (
                    <span
                      style={{
                        color: textTitleProfile,
                        fontWeight: "500",
                        margin: "0 5px",
                        lineHeight: "normal",
                        marginTop: "2px",
                      }}
                    >
                      {modalModuleItem.point}{" "}
                      {t("feature.feature_tm.points_earned")}
                    </span>
                  )
                ) : (
                  <span
                    style={{
                      color: textTitleProfile,
                      fontWeight: "500",
                      margin: "0 5px",
                      lineHeight: "normal",
                    }}
                  >
                    -
                  </span>
                )
              }
              moduleType={modalModuleItem.module_type}
              dividerStyle={{ margin: "20px 0" }}
              desc={
                modalModuleItem.description != "" ? (
                  <div
                    style={{
                      textAlign: "left",
                      lineHeight: "20px",
                      whiteSpace: "pre-wrap",
                      color: textDescProfile,
                      maxHeight: 150,
                      overflowY: "auto",
                    }}
                  >
                    {modalModuleItem.description}
                  </div>
                ) : (
                  ""
                )
              }
              overDue={""}
            />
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
            onClick={() => setModalModule(false)}
          >
            {t("feature.feature_tm.close")}
          </Button>
        </div>
      </Modal>
    </>
  );
}

export default AdditionalLearning;
