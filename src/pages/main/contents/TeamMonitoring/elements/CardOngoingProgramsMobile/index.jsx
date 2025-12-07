import { Row, Card, Space, Image, Progress } from "antd";
import { useTranslation } from "react-i18next";

import "moment/dist/locale/id";

import {
  ColorGrey,
  progressBarLine,
} from "../../../../../../config/constant/color/index";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import IcTotalMembersCard from "../../../../../../assets/images/svgs/ic_cardteamprogram_teammonitoring.svg";

import styles from "./styles";

function CardOngoingProgramMobile({ index, item, countProgress }) {
  const { t, i18n } = useTranslation();

  const handleDirectToJourney = (e, id) => {
    e.preventDefault();
    const url = `/team-monitoring/journey/${item.program_id}`;
    localStorage.setItem("pageBack", JSON.stringify("team-monitoring"));
    if (window.location.pathname !== url) {
      window.location.href = url;
    }
  };

  return (
    <div
      onClick={(e) => handleDirectToJourney(e, item.id)}
      data-index={index}
      key={index}
      style={{ width: "100%" }}
    >
      <Card
        style={{ width: "100%" }}
        styles={{
          body: {
            padding: 0,
            boxShadow: "0px 2px 4px 0px #0000000F",
            borderRadius: "8px",
            borderColor: ColorGrey,
          },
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
                src={
                  item.thumbnail
                }
                fallback={defaultImage}
                alt="OnGoing Course"
              />
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "8px",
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
                    {item.program_name}
                  </div>
                </div>

                <div>
                  <div style={styles.middleWrapper}>
                    {/* <img
                      style={styles.membersCompleteImg}
                      src={IcTotalMembersCard}
                      alt="icon members completed"
                    /> */}
                    <span style={styles.membersCompleteWord}>
                      {item.total_completed_user}/{item.total_user}{" "}
                      {t("feature.feature_tm.member_completed")}
                    </span>
                  </div>

                  <div className="progress-bar-members-completed">
                    <Progress
                      percent={countProgress(
                        item.total_completed_user,
                        item.total_user,
                      )}
                      type="line"
                      showInfo={false}
                      strokeColor={progressBarLine}
                      style={{ marginBottom: 0 }}
                    />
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

export default CardOngoingProgramMobile;
