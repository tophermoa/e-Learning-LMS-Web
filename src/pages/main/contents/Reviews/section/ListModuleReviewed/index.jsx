import React, { useEffect, useState } from "react";
import {
  ConfigProvider,
  Row,
  Col,
  Image,
  Card,
  Flex,
  Space,
  Modal,
  Button,
} from "antd";
import { NavLink, Link, useOutletContext, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { setRefetchAnchorReview } from "../../../../../../redux/features/review/reviewSlice";

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import { Loader } from "../../../../../../components/Loader";
import ICDeleteModule from "../../../../../../assets/images/svgs/ic_delete_module_review.svg";

import {
  ColorPrimary,
  colorTransparentBackgroundGrey,
  colorTextTitle,
  textDescMyLearningJourney,
  textTitleMyLearningJourney,
  colorTextTitleMobile,
  textDescPlayModule,
  colorTextDesc,
} from "../../../../../../config/constant/color/index";

import { setShowDetailsModuleReview } from "../../../../../../redux/features/main/localizationSlice";

import styles from "./styles";

// for translate
import { useTranslation } from "react-i18next";

import useActions from "./hooks/useActions";

const ListModuleReviewed = ({
  isMobileVersion,
  loadingAnchorReview,
  modulNeedReview,
}) => {
  const { t, i18n } = useTranslation();

  const [
    loading,
    userData,
    totalJourney,
    totalJourneyCompleted,
    allJourneyData,
    listJourney,
    listCourse,
    mainState,
  ] = useOutletContext();

  const currSubmitModuleReviewId = useSelector(
    (state) => state.review.currSubmitModuleReviewId,
  );
  const dispatch = useDispatch();

  const [openConfirmDeleteModal, setOpenConfirmDeleteModal] = useState(false);
  const [moduleIdDelete, setModuleIdDelete] = useState();
  const [titleSelectedModuleDelete, setTitleSelectedModuleDelete] = useState();
  let navigate = useNavigate();

  const {
    loadingLMReview,
    listModuleReviewData,
    dateModuleConvert,
    deleteModule,
  } = useActions(mainState, titleSelectedModuleDelete);

  useEffect(() => {
    if (loadingLMReview === false) {
      if (listModuleReviewData.length > 0 && !isMobileVersion) {
        autoClickFirstModule();
      }
    }
  }, [loadingLMReview]);

  const autoClickFirstModule = () => {
    if (currSubmitModuleReviewId === null) {
      document.querySelectorAll(".card-module-review").forEach((e, idx) => {
        if (parseInt(e.getAttribute("data-id")) === 0) {
          e.click();
        }
      });
    } else {
      let stay = {
        isStay: false,
        module_id: null,
      };

      // get module-id submitted module
      document.querySelectorAll(".card-module-review").forEach((e, idx) => {
        if (
          parseInt(e.getAttribute("module-id")) ===
          parseInt(currSubmitModuleReviewId)
        ) {
          stay.isStay = true;
          stay.module_id = parseInt(e.getAttribute("module-id"));
        }
      });

      // determine click type
      if (stay.isStay === true) {
        document.querySelectorAll(".card-module-review").forEach((e, idx) => {
          if (parseInt(e.getAttribute("module-id")) === stay.module_id) {
            e.click();
          }
        });
      } else {
        document.querySelectorAll(".card-module-review").forEach((e, idx) => {
          if (parseInt(e.getAttribute("data-id")) === 0) {
            e.click();
          }
        });
      }
    }
  };

  const showDetailModuleReview = (e, item) => {
    e.preventDefault();
    dispatch(setShowDetailsModuleReview(true));
    navigate(`/reviews/module/${item.module_id}/${item.journey_id}`, {
      state: {
        moduleId: item.module_id,
        journeyId: item.journey_id,
        moduleName: item.module_name,
        journeyName: item.journey_name,
        thumbnail: item.thumbnail,
      },
    });
  };

  const checkIsCouldbeDelete = (item) => {
    let isNow = moment().format("YYYY-MM-DD");
    // let endDateDay = moment('2024-04-19', "YYYY-MM-DD");
    let endDateDay = moment(item.deadline, "YYYY-MM-DD");

    // if all user already submit first submission
    if (
      item.has_all_users_first_submission === 1 &&
      moment(isNow).isAfter(endDateDay) == true
    ) {
      // if(moment(isNow).isAfter(endDateDay) == true){
      return true;
    } else {
      return false;
    }
  };

  useEffect(() => {
    dispatch(setRefetchAnchorReview(null));
  }, []);

  const renderCard = (item, index) => {
    const cardContent = (
      <Card
        key={index}
        bordered={false}
        data-id={index}
        bodyStyle={{
          padding: 0,
          boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
          borderRadius: "8px",
        }}
        style={{ width: "100%" }}
      >
        <Row
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            width: "100%",
            textAlign: "left",
          }}
        >
          <Space
            direction={"horizontal"}
            style={{
              borderRadius: "0",
              width: "100%",
              gap: "0px",
            }}
            className={"space-learning-journey"}
          >
            <div
              style={{
                width: "100%",
                height: "auto",
              }}
            >
              <Image
                preview={false}
                width={101}
                height={116}
                style={{ objectFit: "cover", borderRadius: "8px" }}
                src={item.thumbnail}
                fallback={defaultImage}
                alt="Thumbnail Review"
              />
            </div>
            <Space
              direction="vertical"
              style={{ width: "100%", padding: "10px 12px" }}
            >
              <div
                className="title-program"
                style={{
                  height: "38px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: colorTextTitleMobile,
                  textAlign: "left",
                  // width: "88%",
                }}
              >
                <div
                  className={"break-dots-second-line"}
                  style={{
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    lineHeight: "16px",
                    width: "100%",
                  }}
                >
                  {item.module_name}
                </div>
              </div>
              <div>
                <div
                  style={{
                    textAlign: "left",
                    lineHeight: "normal",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <span style={styles.thHeadMobile}>
                    {t("feature.feature_reviews.anchor.program")}
                  </span>
                  <span>:&nbsp;</span>
                  <span
                    style={styles.journeyTitleMobile}
                    className="break-dots-first-line"
                  >
                    {item.journey_name}
                  </span>
                </div>
                <div
                  style={{
                    textAlign: "left",
                    lineHeight: "normal",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <span style={styles.thHeadMobile}>
                    {t("feature.feature_reviews.anchor.deadline")}
                  </span>
                  <span>:&nbsp;</span>
                  <span
                    style={styles.journeyTitleMobile}
                    className="break-dots-first-line"
                  >
                    {dateModuleConvert(item.deadline)}
                  </span>
                </div>
                <div
                  style={{
                    textAlign: "left",
                    lineHeight: "normal",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <span style={styles.thHeadMobile}>
                    {t("feature.feature_reviews.anchor.need_review")}
                  </span>
                  <span>:&nbsp;</span>
                  <span
                    style={styles.journeyTitleMobile}
                    className="break-dots-first-line"
                  >
                    {item.need_review}
                  </span>
                </div>
                {/* <table
                  style={{ width: "100%" }}
                  // className="module-review-table"
                >
                  <tbody>
                    <tr
                      className="tr-top-table"
                      style={{ textAlign: "left", lineHeight: "normal" }}
                    >
                      <td style={styles.thHeadMobile}>
                        {t("feature.feature_reviews.anchor.program")}
                      </td>
                      <td style={{ padding: 0 }}>:&nbsp;</td>
                      <td
                        style={styles.journeyTitleMobile}
                        className="break-dots-first-line"
                      >
                        {item.journey_name}
                      </td>
                    </tr>
                    <tr
                      className="tr-top-table"
                      style={{ textAlign: "left", lineHeight: "normal" }}
                    >
                      <td style={styles.thHeadMobile}>
                        {t("feature.feature_reviews.anchor.deadline")}
                      </td>
                      <td style={{ padding: 0 }}>:&nbsp;</td>
                      <td style={styles.journeyTitleMobile}>
                        {dateModuleConvert(item.deadline)}
                      </td>
                    </tr>
                    <tr
                      className="tr-top-table"
                      style={{ textAlign: "left", lineHeight: "normal" }}
                    >
                      <td style={styles.thHeadMobile}>
                        {t("feature.feature_reviews.anchor.need_review")}
                      </td>
                      <td style={{ padding: 0 }}>:&nbsp;</td>
                      <td style={styles.journeyTitleMobile}>
                        {item.need_review}
                      </td>
                    </tr>
                  </tbody>
                </table> */}
              </div>
            </Space>
          </Space>
        </Row>
      </Card>
    );

    if (isMobileVersion) {
      return (
        <div
          data-id={index}
          module-id={item.module_id}
          onClick={(e) => showDetailModuleReview(e, item)}
          key={index}
          className={`card-module-review ${
                    index === listModuleReviewData.length - 1
                      ? "last-child-element"
                      : ""
                  } mobile`}
          name="card-module-review"
          style={styles.navlinkMobile}
        >
          {cardContent}
        </div>
      );
    }

    return cardContent;
  };

  return isMobileVersion ? (
    <Row
      className="row-section-my-learning-journey"
      style={{ padding: "18px" }}
    >
      {loadingLMReview ? (
        <Loader />
      ) : (
        <Flex className="h-100 w-100" wrap="wrap" gap="middle">
          {listModuleReviewData && listModuleReviewData.length > 0 ? (
            listModuleReviewData.map((item, index) => renderCard(item, index))
          ) : (
            isMobileVersion ?
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: colorTextDesc,
                  lineHeight: "normal",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  textAlign: "center",
                  transform: "translate(-50%, -50%)",
                  top: "50%",
                  left: "50%",
                  position: "fixed",
                  width: "100%",
                }}
              >
                {t(
                "feature.feature_reviews.empty_state.no_submissions_need_review",
              )}
              </div>
                            
            : <div
              style={{
                fontSize: 14,
                fontWeight: 500,
                marginTop: 23,
                display:
                  loadingAnchorReview === true
                    ? "none"
                    : modulNeedReview > 0
                    ? "none"
                    : "block",
              }}
            >
              {t(
                "feature.feature_reviews.empty_state.no_submissions_need_review",
              )}
            </div>
            
          )}
        </Flex>
      )}
    </Row>
  ) : (
    <ConfigProvider
      theme={{
        components: {
          Modal: {
            borderRadiusLG: "16px",
            borderRadiusSM: "16px",
            borderRadiusXS: "16px",
          },
        },
        token: {
          borderRadiusLG: 28,
          fontFamily: "Roboto",
          motionDurationMid: "0.2s",
        },
      }}
    >
      <Card bodyStyle={styles.bodyStyle}>
        <div style={styles.wrapper}>
          {loadingLMReview ? (
            <Loader />
          ) : listModuleReviewData && listModuleReviewData.length > 0 ? (
            listModuleReviewData.map((item, index) => (
              <div
                key={index}
                className="list-item-module-reviewed"
                style={{ position: "relative", padding: index === (listModuleReviewData.length - 1) ? 0 : "0 0 20px 0" }}
              >
                <NavLink
                  data-id={index}
                  module-id={item.module_id}
                  to={`/reviews/module/${item.module_id}/${item.journey_id}`}
                  key={index}
                  className={`card-module-review ${
                    index === listModuleReviewData.length - 1
                      ? "last-child-element"
                      : ""
                  }`}
                  name="card-module-review"
                  style={styles.navlink}
                >
                  <Flex>
                    <div>
                      <Image
                        preview={false}
                        width={131}
                        height={91}
                        style={styles.imgThumb}
                        src={item.thumbnail}
                        fallback={defaultImage}
                        alt="Thumbnail Module Review"
                      />
                    </div>
                    <div style={styles.contentWrap}>
                      <div
                        className="card-title-module-review"
                        style={styles.titleModule}
                      >
                        {item.module_name}
                      </div>
                      <div>
                        <table
                          style={styles.width100}
                          className="module-review-table"
                        >
                          <tbody>
                            <tr
                              className="tr-top-table"
                              style={styles.textAlignLeft}
                            >
                              <td style={styles.thHead}>
                                {t("feature.feature_reviews.anchor.program")}
                              </td>
                              <td>:&nbsp;</td>
                              <td style={styles.journeyTitle}>
                                {item.journey_name}
                              </td>
                            </tr>
                            <tr
                              className="tr-top-table"
                              style={styles.textAlignLeft}
                            >
                              <td style={styles.thHead}>
                                {t("feature.feature_reviews.anchor.deadline")}
                              </td>
                              <td>:&nbsp;</td>
                              <td style={styles.tdText}>
                                {dateModuleConvert(item.deadline)}
                              </td>
                            </tr>
                            <tr
                              className="tr-top-table"
                              style={styles.textAlignLeft}
                            >
                              <td style={styles.thHead}>
                                {t(
                                  "feature.feature_reviews.anchor.need_review",
                                )}
                              </td>
                              <td>:&nbsp;</td>
                              <td style={styles.tdText}>{item.need_review}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div
                      style={{ width: 24, marginLeft: "auto", marginRight: 0 }}
                    ></div>
                  </Flex>
                </NavLink>
                <div
                  style={{
                    marginLeft: "auto",
                    marginRight: 0,
                    width: 24,
                    display: checkIsCouldbeDelete(item) ? "block" : "none",
                    position: "absolute",
                    top: 0,
                    right: 0,
                  }}
                  onClick={() => {
                    setOpenConfirmDeleteModal(true);
                    setModuleIdDelete(item.module_id);
                    setTitleSelectedModuleDelete(item.module_name);
                  }}
                >
                  <Image
                    preview={false}
                    width={24}
                    height={24}
                    src={ICDeleteModule}
                    fallback={ICDeleteModule}
                    alt="Delete Module"
                  />
                </div>
              </div>
            ))
          ) : (
            <></>
          )}
        </div>
      </Card>

      <Modal
        className="modal-confirm-delete-review"
        open={openConfirmDeleteModal}
        maskClosable="false"
        closeIcon={false}
        width={424}
        transitionName="ant-fade"
        keyboard
        centered
        footer={
          <Row
            style={{ justifyContent: "space-between", padding: "0 32px 32px" }}
          >
            <Button
              key="no-close"
              className="btn btn-sm btn-secondary"
              style={{
                width: "170px",
                borderRadius: "6px",
                border: "1px solid " + ColorPrimary,
                fontWeight: "500",
                height: "48px",
              }}
              name="btn-cancel-close-review"
              onClick={() => setOpenConfirmDeleteModal(false)}
            >
              No
            </Button>
            <Button
              key="yes-close"
              className="btn btn-sm btn-secondary"
              style={{
                width: "170px",
                borderRadius: "6px",
                border: "1px solid " + ColorPrimary,
                fontWeight: "500",
                height: "48px",
              }}
              name="btn-yes-close-review"
              onClick={() => {
                setOpenConfirmDeleteModal(false);
                deleteModule(moduleIdDelete);
              }}
            >
              Yes
            </Button>
          </Row>
        }
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
            padding: "29px 32px 0",
          }}
        >
          <p
            style={{
              color: textTitleMyLearningJourney,
              fontWeight: "500",
              fontSize: "22px",
              margin: 0,
              lineHeight: "normal",
            }}
          >
            Delete module submission “{titleSelectedModuleDelete}”?
          </p>
          <div style={{ marginTop: "9px" }}>
            <span style={{ color: textDescPlayModule, fontSize: 16 }}>
              Once deleted, you will no longer have <br /> access to its review
              history.
            </span>
          </div>
        </div>
      </Modal>
    </ConfigProvider>
  );
};

export default ListModuleReviewed;
