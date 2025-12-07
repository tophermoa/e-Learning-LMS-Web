import { Row, Card, Space, Image } from "antd";
import { useTranslation } from "react-i18next";
import moment from "moment";
import "moment/dist/locale/id";

import {
  ColorGrey,
  textTitleProfile,
  textDescProfile,
} from "../../../../../../../../../../../config/constant/color/index";
import defaultImage from "../../../../../../../../../../../assets/images/png/general/img_thumb_default.png";
import badges_example from "../../../../../../../../../../../assets/images/svgs/ic_badges_certificate.svg";

import styles from "./styles";

function HorizontalCard({
  thumbnail,
  title,
  earned,
  program,
  moduleBadge,
  thumbnailBadge,
  completedOn,
  onClick,
  isScallingVersion,
  noMargin,
}) {
  const { t } = useTranslation();

  return (
    <div
      onClick={() => {
        if (!onClick) return;

        onClick();
      }}
      style={{ width: "100%", marginBottom: noMargin ? 0 : 18 }}
    >
      <Card
        style={{
          width: "100%",
          borderRadius: 10,
          height: "100%",
          boxShadow: "0px 1px 8px 0px rgba(0, 0, 0, 0.1)",
          border: "1px solid rgba(220, 229, 235, 1)",
        }}
        styles={{
          body: {
            padding: 0,
            // boxShadow: "0px 2px 4px 0px #0000000F",
            // borderRadius: "8px",
            // borderColor: ColorGrey,
            // background: "white",
          },
        }}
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
            direction="horizontal"
            style={{
              borderRadius: "0",
              width: "100%",
              gap: "0px",
              display: "block",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {thumbnailBadge ? (
                <div style={{ padding: 12 }}>
                  <div style={{ width: 80 }}>
                    <Image
                      width={82}
                      height={82}
                      preview={false}
                      src={thumbnail}
                      fallback={badges_example}
                    />
                  </div>
                </div>
              ) : (
                <div style={{ width: 144 }}>
                  <Image
                    preview={false}
                    width={146}
                    height={102}
                    style={{
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                    src={thumbnail}
                    fallback={defaultImage}
                    alt="OnGoing Course"
                  />
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: thumbnailBadge ? "12px 12px 12px 0" : "12px",
                  width: "100%",
                  justifyContent: "space-between",
                }}
              >
                <div
                  className="title-program"
                  style={styles.titleProgramWrapperMobile}
                >
                  <div
                    className="break-dots-second-line"
                    style={styles.titleProgram}
                  >
                    {title}
                  </div>
                </div>

                <div>
                  <div style={styles.middleWrapper}>
                    {earned && (
                      <div
                        style={{
                          color: textDescProfile,
                          fontSize: "12px",
                          fontWeight: "400",
                          lineHeight: "16px",
                        }}
                      >
                        {t("feature.feature_tm.earned_on")}{" "}
                        <span
                          style={{
                            fontWeight: "500",
                            color: textTitleProfile,
                            lineHeight: "16px",
                          }}
                        >
                          {moment(earned).format("DD MMM YYYY")}
                        </span>
                      </div>
                    )}

                    {completedOn && (
                      <div
                        style={{
                          fontWeight: "400",
                          // marginBottom: "20px",
                          color: textDescProfile,
                          fontSize: "12px",
                          lineHeight: "14px",
                        }}
                      >
                        {t("feature.feature_tm.completed_on")}{" "}
                        <span
                          style={{
                            fontWeight: "500",
                            fontSize: "12px",
                            color: textTitleProfile,
                            lineHeight: "14px",
                          }}
                        >
                          {moment(completedOn).format("DD MMM YYYY")}
                        </span>
                      </div>
                    )}

                    {program && (
                      <div
                        className="break-dots-first-line"
                        style={{
                          color: textDescProfile,
                          fontSize: "12px",
                          fontWeight: "400",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          wordBreak: "break-all",
                          lineHeight: "16px",
                        }}
                      >
                        {t("feature.feature_tm.from")}{" "}
                        <span
                          style={{
                            fontWeight: "500",
                            color: textTitleProfile,
                            lineHeight: "16px",
                          }}
                        >
                          {program}
                        </span>
                      </div>
                    )}

                    {moduleBadge && (
                      <div
                        className="break-dots-first-line"
                        style={{
                          color: textDescProfile,
                          fontSize: "12px",
                          fontWeight: "400",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          wordBreak: "break-all",
                          lineHeight: "16px",
                        }}
                      >
                        {t("feature.feature_profile.sec_badges.from_badges")}{" "}
                        <span
                          style={{
                            fontWeight: "500",
                            color: textTitleProfile,
                            lineHeight: "16px",
                          }}
                        >
                          {moduleBadge}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Space>
        </Row>
      </Card>
    </div>
  );
}

export default HorizontalCard;
