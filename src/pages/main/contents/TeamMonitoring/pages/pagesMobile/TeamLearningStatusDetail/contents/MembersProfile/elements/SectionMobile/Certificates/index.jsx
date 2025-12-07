import { useState, useEffect, useCallback, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Modal, Image, Row, Button } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import FileSaver from "file-saver";

// for translate
import { useTranslation } from "react-i18next";

import defaultImage from "../../../../../../../../../../../../assets/images/png/general/img_thumb_default.png";

// Color config
import { colorButtonLogOut } from "../../.././../../../../../../../../../config/constant/color/index";
import baseUrl from "../../../../../../../../../../../../config/config.js";

import SectionTitleMobile from "../../../../../../../../elements/SectionTitleMobile";
import HorizontalCard from "../../HorizontalCard";
import ModalListItemCert from "../../ModalListItemCert";

import useActions from "./hooks/useActions";

function CertificatesSection({
  certificate,
  isMobileVersion,
  isScallingVersion,
  modalCertificate,
  setModalCertificate,
}) {
  const { t } = useTranslation();

  const { fetchListCertifPopup, listCertifPopup } =
    useActions(setModalCertificate);
  const sliderRef = useRef(null);

  const [openModal, setOpenModal] = useState(false);
  const [imageItem, setImageItem] = useState();
  const [btnPrev, setBtnPrev] = useState();
  const [btnNext, setBtnNext] = useState();
  const dataLimit = 2;

  const onSwiperMove = (e) => {
    if (btnPrev !== null && btnNext !== null) {
      if (e.activeIndex === 0) {
        btnPrev.classList.add("hidden");
      } else {
        btnPrev.classList.remove("hidden");
      }

      if (e.activeIndex === listCertifPopup.length - 1) {
        btnNext.classList.add("hidden");
      } else {
        btnNext.classList.remove("hidden");
      }

      setImageItem([...listCertifPopup]);
    }
  };

  const downloadImageCertif = () => {
    let url = baseUrl + "/cots/certificate/download?link_file=";

    if (imageItem.length > 1) {
      const combineString = imageItem.join("~");
      FileSaver.saveAs(url + combineString);
    } else {
      FileSaver.saveAs(url + listCertifPopup[0]);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setBtnPrev(document.querySelector("#id-btn-prev-certif-members-profile"));
      setBtnNext(document.querySelector("#id-btn-next-certif-members-profile"));
      setImageItem([...listCertifPopup]);
    }, 500);
  }, [modalCertificate]);

  return (
    <>
      <div>
        <SectionTitleMobile
          data={certificate}
          title={t("feature.feature_tm.certificates")}
          onClick={() => setOpenModal(true)}
          buttonText={t("feature.feature_tm.more")}
          description={
            certificate.length > 0
              ? ""
              : t("feature.feature_tm.no_certificates_acquired")
          }
        />

        <div>
          {certificate.map((data, i) => {
            if (i >= dataLimit) return;

            return (
              <HorizontalCard
                thumbnail={data.file_name}
                title={data.name_certif}
                key={`certificates-${data.id}`}
                earned={data.recived}
                program={data.journey_name}
                onClick={() => {
                  fetchListCertifPopup(
                    data.journey_id,
                    data.course_id,
                    data.module_id,
                  );
                }}
                isScallingVersion={isScallingVersion}
              />
            );
          })}
        </div>
      </div>

      <ModalListItemCert
        data={certificate}
        onClickItem={(item) => {
          fetchListCertifPopup(item.journey_id, item.course_id, item.module_id);
        }}
        onClose={() => setOpenModal(false)}
        open={openModal}
        type={"certificate"}
        isScallingVersion={isScallingVersion}
        title={`${t("feature.feature_tm.certificates")} (${
          certificate?.length || 0
        })`}
        emptyMessage={t("feature.feature_tm.no_certificates_acquired")}
      />

      <Modal
        zIndex={1010}
        className="modal-certificate"
        open={modalCertificate}
        maskClosable={false}
        transitionName="ant-fade"
        width={
          isMobileVersion
            ? isScallingVersion
              ? `${462 * 0.9}px`
              : "90%"
            : 1057
        }
        keyboard
        centered
        footer={null}
        closeIcon={null}
        style={{ textAlign: "center" }}
      >
        <div style={{ padding: "18px" }}>
          <div style={{ overflowY: "scroll", overflowX: "hidden" }}>
            {listCertifPopup.length > 0 && (
              <Swiper
                ref={sliderRef}
                slidesPerView={1}
                spaceBetween={20}
                modules={[Navigation, Pagination]}
                onSlideChange={(e) => onSwiperMove(e)}
                pagination={{
                  clickable: true,
                }}
              >
                {listCertifPopup.map((item, index) => (
                  <SwiperSlide key={index} data-id={index}>
                    <Image
                      width={"100%"}
                      height={"100%"}
                      src={item}
                      fallback={defaultImage}
                      alt="Certificate"
                      preview={false}
                      style={{ borderRadius: "12px", objectFit: "contain" }}
                      id="canvas-image"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>

          <Row
            style={{
              justifyContent: "center",
              flexWrap: "nowrap",
              gap: "4%",
              marginTop: "24px",
            }}
          >
            <Button
              id="close-modal-certificate"
              className="btn btn-sm btn-primary"
              style={{
                width: "100%",
                borderRadius: "6px",
                border: "1px solid " + colorButtonLogOut,
                fontWeight: "500",
                fontSize: "14px",
                height: "40px",
              }}
              name="btn-close-modal-certificate"
              onClick={() => {
                setModalCertificate(false);
              }}
            >
              {t("main.popup.close")}
            </Button>

            {/* <Button
              id="btn-download-certificates-user-profile"
              className="btn btn-sm btn-primary"
              icon={
                <DownloadOutlined
                  style={{
                    marginRight: 4,
                    width: "16px",
                    height: "15px",
                    fontSize: 16,
                    verticalAlign: "middle",
                  }}
                />
              }
              onClick={downloadImageCertif}
              style={{
                width: "48%",
                borderRadius: "6px",
                fontWeight: "500",
                height: "40px",
                fontSize: "14px",
                gap: "1px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              name="btn-download-certificates-user-profile"
            >
              <span style={{ marginTop: 2 }}>
                {t("feature.feature_profile.pop_up.download")}
              </span>
            </Button> */}
          </Row>
        </div>
      </Modal>
    </>
  );
}

export default CertificatesSection;
