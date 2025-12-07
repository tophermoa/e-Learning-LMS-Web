import React from "react";
import { ConfigProvider, Row, Col, Image, Card, Flex, Modal } from "antd";
import HomeTitle from "../../../../components/HomeTitle/index";
import defaultImage from "../../../../assets/images/png/general/img_thumb_default.png";
import { useSelector } from "react-redux";

import ListModuleReviewed from "./section/ListModuleReviewed";
import ListUserReviewed from "./section/ListUserReviewed";
import { Loader } from "../../../../components/Loader";

import {
  ColorPrimary,
  textTitleMyLearningJourney,
  textDescMyLearningJourney,
} from "../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

const Reviews = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const loadingAnchorReview = useSelector(
    (state) => state.review.loadingAnchorReview,
  );
  const modulNeedReview = useSelector((state) => state.review.modulNeedReview);
  const showDetailsModuleReview = useSelector(
    (state) => state.localization.showDetailsModuleReview,
  );

  const HomeTitleText = t(
    "feature.feature_reviews.anchor.review_learner_submissions",
  );

  return (
    <div
      style={
        isMobileVersion ? styles.contentWrapperMobile : styles.contentWrapper
      }
    >
      <ConfigProvider
        theme={{
          token: styles.themeToken,
          components: {
            Radio: {
              buttonCheckedBg: ColorPrimary,
              radioSize: 20,
              dotSize: 12,
              buttonColor: ColorPrimary,
              wrapperMarginInlineEnd: 24,
            },
            Input: {
              hoverBorderColor: ColorPrimary,
              activeBorderColor: ColorPrimary,
            },
          },
        }}
      >
        {!isMobileVersion ? (
          <>
            <Row align={"top"} style={styles.rowHomeTitle}>
              <HomeTitle
                textTitle={HomeTitleText}
                attrTextTitle={"text-title-review"}
                dynamic={false}
              />
              <div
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
            </Row>
            <Row gutter={[10, 20]}>
              {loadingAnchorReview ? <Loader /> : null}
              <Col
                span={11}
                style={{
                  display:
                    loadingAnchorReview === true
                      ? "none"
                      : modulNeedReview > 0
                      ? "block"
                      : "none",
                }}
              >
                <ListModuleReviewed
                  isMobileVersion={isMobileVersion}
                  modulNeedReview={modulNeedReview}
                  loadingAnchorReview={loadingAnchorReview}
                />
              </Col>
              <Col
                span={13}
                style={{
                  display:
                    loadingAnchorReview === true
                      ? "none"
                      : modulNeedReview > 0
                      ? "block"
                      : "none",
                }}
              >
                <ListUserReviewed isMobileVersion={isMobileVersion} />
              </Col>
            </Row>
          </>
        ) : showDetailsModuleReview ? (
          <ListUserReviewed isMobileVersion={isMobileVersion} />
        ) : (
          <ListModuleReviewed
            isMobileVersion={isMobileVersion}
            modulNeedReview={modulNeedReview}
            loadingAnchorReview={loadingAnchorReview}
          />
        )}
      </ConfigProvider>
    </div>
  );
};

export default Reviews;
