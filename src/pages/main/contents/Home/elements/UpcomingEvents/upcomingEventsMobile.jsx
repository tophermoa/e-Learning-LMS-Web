import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, List, Button } from "antd";
import useActions from "./hooks/useActions";
import IClock from "../../../../../../assets/images/custom_svgs/IClock";
import ILocation from "../../../../../../assets/images/custom_svgs/ILocation";
import {
  ColorPrimary,
  colorTextTitle,
  colorTextDesc,
  colorTextTitleMobile,
  ColorGrey,
} from "../../../../../../config/constant/color/index";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import CardSkeletonMobile from "../CardSkeletonMobile";

const UpcomingEventsMobile = ({ eventsLoading, isEmptySetter }) => {
  const { t, i18n } = useTranslation();

  const { loading, dataListEventUser, fetchDetailEventUser } = useActions(
    eventsLoading,
    isEmptySetter,
  );

  const [showAll, setShowAll] = useState(false);

  const handleToggle = () => {
    setShowAll(!showAll);
  };

  const handleOpen = (idEvent) => {
    fetchDetailEventUser(idEvent);
  };

  return loading ? (
    <CardSkeletonMobile loading={loading} />
  ) : (
    dataListEventUser.length > 0 && (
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
            // height: 56,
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
            {t("feature.home.events.event_sec.upcoming_event")}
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
              maxHeight: showAll
                ? `${dataListEventUser.length * 150}px`
                : "300px",
              width: "100%",
            }}
          >
            <List
              itemLayout="horizontal"
              dataSource={dataListEventUser}
              size="medium"
              renderItem={(item, index) => {
                if (!showAll && index >= 2) return null;
                return (
                  <List.Item
                    key={index}
                    data-id={index}
                    id={`list-data-upcoming-events-home-${index}`}
                    onClick={() => handleOpen(item.id)}
                    style={{ marginBottom: 8, cursor: "pointer" }}
                  >
                    <List.Item.Meta
                      className="align-items-center"
                      description={
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              flexDirection: "column",
                              gap: "4px",
                            }}
                          >
                            <div
                              style={{
                                fontSize: 14,
                                fontWeight: "bold",
                                color: ColorPrimary,
                              }}
                            >
                              {item.date_range}
                            </div>
                            <div
                              style={{
                                display:
                                  item.tentative === "tentatively"
                                    ? "block"
                                    : "none",
                                lineHeight: "normal",
                                padding: "3px 8px",
                                borderRadius: 50,
                                background: "#F16F24",
                                fontSize: 12,
                                fontWeight: "bold",
                                color: "#FFFFFF",
                              }}
                            >
                              {t("feature.home.events.event_sec.tentative")}
                            </div>
                            <div
                              className="upcoming-events-title break-dots-second-line"
                              style={{
                                marginBottom: 11,
                                fontSize: 14,
                                fontWeight: 500,
                                color: colorTextTitle,
                                lineHeight: 1.2,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                textAlign: "left",
                              }}
                            >
                              {item.title}
                            </div>
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "flex-start",
                                gap: "24px",
                              }}
                            >
                              <div
                                style={{
                                  minWidth: 90,
                                  lineHeight: "normal",
                                  display: "flex",
                                  flexDirection: "row",
                                  justifyContent: "flex-start",
                                  alignItems: "center",
                                }}
                              >
                                <div
                                  style={{
                                    marginRight: 6,
                                    display: "flex",
                                  }}
                                >
                                  <IClock
                                    fill={"#67686D"}
                                    width={12}
                                    height={12}
                                  />
                                </div>
                                <div
                                  style={{
                                    fontSize: 12,
                                    color: colorTextDesc,
                                    fontWeight: 400,
                                  }}
                                >
                                  {item.time_range}
                                </div>
                              </div>
                              <div
                                style={{
                                  lineHeight: "normal",
                                  display: "flex",
                                  flexDirection: "row",
                                  justifyContent: "flex-start",
                                  alignItems: "center",
                                }}
                              >
                                <div
                                  style={{
                                    marginRight: 6,
                                    display: "flex",
                                  }}
                                >
                                  <ILocation
                                    fill={"#67686D"}
                                    width={12}
                                    height={12}
                                  />
                                </div>
                                <div
                                  className="break-dots-first-line"
                                  style={{
                                    fontSize: 12,
                                    color: colorTextDesc,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    textAlign: "left",
                                  }}
                                >
                                  {item.location}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      }
                    />
                  </List.Item>
                );
              }}
            />
          </div>
          {dataListEventUser.length > 2 && (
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
export default UpcomingEventsMobile;
