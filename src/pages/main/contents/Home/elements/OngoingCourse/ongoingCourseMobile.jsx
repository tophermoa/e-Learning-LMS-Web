import { Row, Card, Space, Progress, Button, Image } from "antd";
import useActions from "./hooks/useActions";
import styles from "./styles";
import { Link } from "react-router-dom";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import {
  progressBarLine,
  ColorGrey,
  ColorPrimary,
  colorTextTitleMobile,
} from "../../../../../../config/constant/color/index";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import CardSkeletonMobile from "../CardSkeletonMobile";

const OngoingCourseMobile = ({
  onGoingCourseLoading,
  listCourseOngoing,
  listJourneyOGC,
  isEmptySetter,
}) => {
  const { loading, totalCourse, totalCourseCompleted, onGoingCourse } =
    useActions(
      onGoingCourseLoading,
      listCourseOngoing,
      listJourneyOGC,
      isEmptySetter,
    );

  const percentageProgress = (moduleCompleted, totalModule) => {
    return (moduleCompleted / totalModule) * 100;
  };

  const { t, i18n } = useTranslation();

  const [showAll, setShowAll] = useState(false);

  const handleToggle = () => {
    setShowAll(!showAll);
  };

  return loading ? (
    <CardSkeletonMobile loading={loading} />
  ) : (
    onGoingCourse.length > 0 && (
      <Card
        style={{ width: "100%", marginTop: 20 }}
        bodyStyle={{
          padding: "18px 20px",
          borderRadius: "6px",
          borderColor: ColorGrey,
          boxShadow: "0px 2px 4px 0px #0000000F",
        }}
      >
        <div
          style={{
            display: "block",
            textAlign: "left",
            marginBottom: 8,
            overflow: "hidden",
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              color: colorTextTitleMobile,
            }}
            className="break-dots-second-line"
          >
            {t("feature.home.main_content.ongoing_course")}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              overflow: "hidden",
              transition: "max-height 1s ease",
              maxHeight: showAll ? `${onGoingCourse.length * 150}px` : "300px",
              width: "100%",
            }}
          >
            {onGoingCourse.map((item, index) => {
              if (!showAll && index >= 2) return null;
              return (
                <Link
                  to={`/my-learning-journey/journey/${item.journey_id}/course/${item.id}?from=home`}
                  data-index={index}
                  key={index}
                  style={{ width: "100%" }}
                >
                  <Card
                    style={{ width: "100%", marginBottom: "18px" }}
                    bodyStyle={{
                      padding: 0,
                      boxShadow: "0px 2px 4px 0px #0000000F",
                      borderRadius: "8px",
                      borderColor: ColorGrey,
                    }}
                  >
                    <Row
                      key={index}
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
                            width: "100%",
                          }}
                        >
                          <Image
                            preview={false}
                            width={166}
                            height={116}
                            style={{
                              objectFit: "cover",
                              borderRadius: "8px",
                            }}
                            src={item.thumbnail}
                            fallback={defaultImage}
                            alt="OnGoing Course"
                          />
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              padding: "8px",
                              width: "100%",
                            }}
                          >
                            <div
                              className="title-course"
                              style={styles.wrapTitleCourseMobile}
                            >
                              <div
                                className="break-dots-second-line"
                                style={styles.titleCourse}
                              >
                                {item.name}
                              </div>
                            </div>

                            <div
                              className="title-program"
                              style={styles.titleProgramMobile}
                            >
                              <p
                                className="break-dots-second-line"
                                style={styles.titleCourse}
                              >
                                {item.journey_name}
                              </p>
                            </div>

                            <div className="progress-bar-module-mobile">
                              <Progress
                                percent={percentageProgress(
                                  item.total_completed,
                                  item.total_module,
                                )}
                                format={() =>
                                  `${item.total_completed}/${item.total_module}`
                                }
                                type="line"
                                strokeColor={progressBarLine}
                              />
                            </div>
                          </div>
                        </div>
                      </Space>
                    </Row>
                  </Card>
                </Link>
              );
            })}
          </div>
          {onGoingCourse.length > 2 && (
            <Button
              type="link"
              onClick={handleToggle}
              style={{
                color: ColorPrimary,
                fontSize: 14,
                fontWeight: 500,
              }}
            >
              {showAll ? (
                <span>
                  {t("main.popup.close")}{" "}
                  <UpOutlined style={{ color: ColorPrimary, fontSize: 12 }} />
                </span>
              ) : (
                <span>
                  {t("main.popup.more")}{" "}
                  <DownOutlined style={{ color: ColorPrimary, fontSize: 12 }} />
                </span>
              )}
            </Button>
          )}
        </div>
      </Card>
    )
  );
};
export default OngoingCourseMobile;
