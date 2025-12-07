import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, List, Button, Image, Typography } from "antd";
import useActions from "./hooks/useActions";
import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import {
  ColorPrimary,
  colorTextTitleMobile,
  ColorGrey,
  colorAlertExpiring,
  underFiveDaysLeft,
  aboveFiveDaysLeft,
  colorTextTitle,
} from "../../../../../../config/constant/color/index";
import { DownOutlined, UpOutlined, WarningFilled } from "@ant-design/icons";
import CardSkeletonMobile from "../CardSkeletonMobile";
import { useNavigate } from "react-router-dom";
const { Text } = Typography;
import { setLocalStorage } from "../../../../../../utils";

const ExpiringProgramMobile = ({
  expiringLoading,
  listJourneyExpiring,
  isEmptySetter,
}) => {
  const { t, i18n } = useTranslation();

  const { loading, expiringJourney } = useActions(
    expiringLoading,
    listJourneyExpiring,
    isEmptySetter,
  );

  const [showAll, setShowAll] = useState(false);

  let navigate = useNavigate();

  const handleToggle = () => {
    setShowAll(!showAll);
  };

  const handleNavigation = (id) => {
    navigate(`/my-learning-journey/journey/${id}`);
    setLocalStorage("pageBack", JSON.stringify("home"));
  };

  return loading ? (
    <CardSkeletonMobile loading={loading} />
  ) : (
    expiringJourney.length > 0 && (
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
            height: 56,
            overflow: "hidden",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontWeight: 500,
              color: colorTextTitleMobile,
              marginBottom: 8,
            }}
            className="break-dots-second-line"
          >
            {t("feature.home.main_content.overdue_in_a_month")}
          </span>
          <div style={{ display: "flex", alignItems: "center" }}>
            <WarningFilled style={{ color: colorAlertExpiring }} /> &nbsp;
            <Text
              style={{
                fontSize: "12px",
                color: colorAlertExpiring,
                lineHeight: "normal",
                fontWeight: "100%",
              }}
            >
              {t("feature.home.main_content.lets_continue_before_late")}
            </Text>
          </div>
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
                ? `${expiringJourney.length * 150}px`
                : "300px",
              width: "100%",
            }}
          >
            <List
              itemLayout="horizontal"
              dataSource={expiringJourney}
              size="medium"
              renderItem={(item, index) => {
                if (!showAll && index >= 2) return null;
                return (
                  <List.Item
                    key={index}
                    data-id={index}
                    id={`list-data-expiring-in-month-home-${index}`}
                    onClick={() => handleNavigation(item.id)}
                    style={{ marginBottom: 8 }}
                  >
                    <List.Item.Meta
                      avatar={
                        <Image
                          width={39}
                          height={39}
                          preview={false}
                          style={{
                            borderRadius: "4px",
                            objectFit: "cover",
                          }}
                          src={item.thumbnail}
                          fallback={defaultImage}
                          alt="Program Expiring Mobile"
                        />
                      }
                      title={
                        <div
                          className="break-dots-second-line"
                          style={{
                            fontSize: 14,
                            fontWeight: 500,
                            color: colorTextTitle,
                            lineHeight: "100%",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            textAlign: "left",
                          }}
                        >
                          {item.name}
                        </div>
                      }
                      className="align-items-center"
                    />
                    <div
                      className="d-flex flex-column align-items-center"
                      style={{
                        color:
                          item.days_left <= 5
                            ? underFiveDaysLeft
                            : aboveFiveDaysLeft,
                      }}
                    >
                      <div
                        style={{
                          fontSize: "18px",
                          lineHeight: "normal",
                          fontWeight: "500",
                        }}
                      >
                        {item.days_left}
                      </div>
                      <div
                        style={{
                          fontSize: "10px",
                          lineHeight: "normal",
                        }}
                      >
                        {item.days_left > 1 ? (
                          <>{t("feature.home.main_content.days_left")}</>
                        ) : (
                          <>{t("feature.home.main_content.day_left")}</>
                        )}
                      </div>
                    </div>
                  </List.Item>
                );
              }}
            />
          </div>
          {expiringJourney.length > 2 && (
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
export default ExpiringProgramMobile;
