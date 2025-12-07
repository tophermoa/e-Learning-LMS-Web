import React, { useState, useEffect } from "react";
import { useOutletContext, Link } from "react-router-dom";
import {
  Table,
  Card,
  Image,
  Row,
  Col,
  Select,
  Modal,
  Progress,
  Divider,
  Input,
  ConfigProvider,
  Flex,
} from "antd";
import {
  CloseOutlined,
  SearchOutlined,
  DownOutlined,
  UpOutlined,
} from "@ant-design/icons";
import moment from "moment";
import "moment/dist/locale/id";
import { useDispatch, useSelector } from "react-redux";
import ICCopy from "../../../../../../assets/images/svgs/ic_copy_rewards.svg";
import useActions from "./hooks/useActions";
import { Loader } from "../../../../../../components/Loader";
import HomeTitle from "../../../../../../components/HomeTitle/index";
import {
  setIsOpenSnack,
  setSnackMessage,
  setIsCopy,
  setSnackBarTime,
} from "../../../../../../redux/features/rewards/rewardsSlice";

// for translate
import { useTranslation } from "react-i18next";

import {
  colorAlertRedDark,
  ColorPrimary,
  ColorSecondary,
  colorTextDesc,
  colorTextTitleMobile,
} from "../../../../../../config/constant/color/index";
import EmptyHistory from "../../../../../../assets/images/svgs/ic_empty_rewardhistory.svg";

const RewardHistory = ({ isMobileVersion }) => {
  const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
  const { t, i18n } = useTranslation();
  const localeDate = i18n.language === "en" ? "en" : "id";

  const [dataTableHistory, setDataTableHistory] = useState([]);

  const dispatch = useDispatch();

  const HomeTitleText = t("feature.feature_rewards.history.redeem_history");

  const { loadingTableHistory, listHistoryReward } = useActions();

  const columns = [
    {
      title: t("feature.feature_rewards.history.date_and_time"),
      dataIndex: "date_time",
      width: 150,
    },
    {
      title: t("feature.feature_rewards.history.product"),
      dataIndex: "product",
      width: 732,
    },
    {
      title: t("feature.feature_rewards.history.points"),
      dataIndex: "points",
      align: "right",
    },
    {
      title: t("feature.feature_rewards.history.redeem_code"),
      dataIndex: "redeem_code",
      width: 140,
    },
  ];

  function fallbackCopyToClipboard(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);

    const selected =
      document.getSelection().rangeCount > 0
        ? document.getSelection().getRangeAt(0)
        : false;

    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);

    if (selected) {
      document.getSelection().removeAllRanges();
      document.getSelection().addRange(selected);
    }

    console.log("Copied using fallback method");
  }

  const copyToClipboard = (index) => {
    // This is a placeholder
    var copyText = document.getElementById("code-redeem-" + index);

    copyText.select();
    // copyText.setSelectionRange(0, 99999); // For mobile devices

    if (isMobileVersion) {
      if (navigator.clipboard && window.isSecureContext) {
        // Modern browser with secure context (https)
        navigator.clipboard
          .writeText(copyText.value)
          .then(() => {
            console.log("Copied to clipboard");
          })
          .catch((err) => {
            console.warn("Clipboard error:", err);
            fallbackCopyToClipboard(copyText.value);
            // alert("error copying to clipboard");
          });
      } else {
        // Fallback for older browsers / insecure context
        fallbackCopyToClipboard(copyText.value);
        // alert("error copying to clipboard");
      }
    } else {
      navigator.clipboard.writeText(copyText.value);
    }

    dispatch(setIsCopy(true));
    dispatch(
      setSnackMessage(
        t("feature.feature_rewards.popup_earn_rewards.redeem_code_copied"),
      ),
    );
    dispatch(setIsOpenSnack(true));
    dispatch(setSnackBarTime(3000));
  };

  const manipulateDataTable = () => {
    const result = [];
    for (let i = 0; i < listHistoryReward.length; i++) {
      result.push({
        key: i,
        date_time: (
          <>
            {dateModuleConvert(listHistoryReward[i].original_redeem_date)}{" "}
            {listHistoryReward[i].redeem_hour}
          </>
        ),
        product: (
          <div
            className="break-dots-second-line"
            style={{ overflow: "hidden", textOverflow: "ellipsis" }}
          >
            {listHistoryReward[i].title}
          </div>
        ),
        points: (
          <div style={{ color: colorAlertRedDark, textAlign: "right" }}>
            -{numberWithDot(parseInt(listHistoryReward[i].point))}
          </div>
        ),
        redeem_code: (
          <div style={{ fontWeight: 500 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
              }}
            >
              <div style={{ width: "100%", marginRight: 10 }}>
                {listHistoryReward[i].redeem_code}
                <div style={{ display: "none" }}>
                  <input
                    type="text"
                    readOnly
                    value={listHistoryReward[i].redeem_code}
                    id={`code-redeem-${i}`}
                  />
                </div>
              </div>
              <div>
                <div
                  className="copy-icon-wrapper"
                  style={{
                    padding: "0 6px 2px 6px",
                    background: ColorSecondary,
                    border: "1px solid " + ColorPrimary,
                    borderRadius: 6,
                  }}
                >
                  <Image
                    className="copy-icon"
                    name="btn-copy-code-history-rewards"
                    width={12}
                    height={12}
                    preview={false}
                    src={ICCopy}
                    alt="icon copy"
                    onClick={() => copyToClipboard(i)}
                  />
                </div>
              </div>
            </div>
          </div>
        ),
      });
    }

    setDataTableHistory(result);
  };

  const numberWithDot = (x) => {
    if (x !== null && x !== undefined) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
  };

  const dateModuleConvert = (data) => {
    return moment(data).locale(localeDate).format("DD MMM YYYY");
  };

  useEffect(() => {
    if (loadingTableHistory === false) manipulateDataTable();
  }, [loadingTableHistory, reRenderMenu]);

  const styleNotEmpty = {
    padding: isMobileVersion ? "18px" : "20px 40px",
  };

  const styleEmpty = {
    padding: "20px 40px",
    height: "100%",
    display: "flex",
    flexDirection: "column",
  };

  const renderListMobile = () => {
    if (loadingTableHistory) {
      return <Loader />;
    }

    if (dataTableHistory && dataTableHistory.length > 0) {
      return (
        <Flex className="h-100 w-100" wrap="wrap" gap="middle">
          {listHistoryReward.map((data, index) => {
            return (
              <Card
                style={{ width: "100%", height: "100%", borderRadius: 16 }}
                variant="borderless"
                styles={{
                  body: {
                    padding: "0",
                    boxShadow: "0 1px 4px rgba(0, 0, 0, 0.1)",
                    borderRadius: 16,
                  },
                }}
              >
                <div style={{ padding: "16px 16px 0 16px" }}>
                  <h3
                    className="break-dots-second-line"
                    style={{
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      textAlign: "left",
                      fontSize: "14px",
                      fontWeight: 500,
                      marginBottom: 16,
                      lineHeight: isMobileVersion ? "18px" : "normal",
                      color: isMobileVersion ? colorTextTitleMobile : "inherit",
                    }}
                  >
                    {data.title}
                  </h3>

                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span>
                      {" "}
                      {dateModuleConvert(data.original_redeem_date)}{" "}
                      {data.redeem_hour}
                    </span>
                    <span
                      style={{ color: colorAlertRedDark, textAlign: "right" }}
                    >
                      {" "}
                      -{numberWithDot(parseInt(data.point))} Points
                    </span>
                  </div>
                </div>

                <Divider style={{ margin: "16px 0" }} variant="dashed" />

                <div style={{ fontWeight: 500, padding: "0 16px 16px 16px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={
                        isMobileVersion
                          ? {
                              width: "auto",
                              marginRight: 10,
                              fontSize: 14,
                              lineHeight: "18px",
                              color: colorTextTitleMobile,
                            }
                          : { width: "auto", marginRight: 10 }
                      }
                    >
                      #{data.redeem_code}
                      <div style={{ display: "none" }}>
                        <input
                          type="text"
                          readOnly
                          value={data.redeem_code}
                          id={`code-redeem-${index}`}
                        />
                      </div>
                    </div>

                    <div
                      className="copy-icon-wrapper"
                      style={{
                        padding: "0 6px 2px 6px",
                        background: ColorSecondary,
                        border: "1px solid " + ColorPrimary,
                        borderRadius: 6,
                      }}
                    >
                      <Image
                        className="copy-icon"
                        name="btn-copy-code-history-rewards"
                        width={12}
                        height={12}
                        preview={false}
                        src={ICCopy}
                        alt="icon copy"
                        onClick={() => copyToClipboard(index)}
                      />
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </Flex>
      );
    }

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <div style={{ marginBottom: 23 }}>
          <img
            src={EmptyHistory}
            style={{ width: 160, height: 140 }}
            alt="Empty State History"
          />
        </div>
        <div
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: colorTextDesc,
            lineHeight: "19px",
          }}
        >
          {t("feature.feature_rewards.emtpy_state.no_rewards_redeemed")}
        </div>
      </div>
    );
  };

  return (
    <div style={dataTableHistory.length > 0 ? styleNotEmpty : styleEmpty}>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Roboto",
            borderRadiusLG: "24px",
          },
        }}
      >
        {!isMobileVersion && (
          <Row
            align={"top"}
            style={{ marginBottom: "20px", lineHeight: "normal" }}
          >
            <HomeTitle textTitle={HomeTitleText} dynamic={false} />
          </Row>
        )}

        {isMobileVersion ? (
          renderListMobile()
        ) : (
          <Row
            style={{
              height: dataTableHistory.length > 0 ? "auto" : "100%",
            }}
          >
            <Col span={24}>
              <Card
                style={{ width: "100%", height: "100%", borderRadius: 16 }}
                bordered={true}
                bodyStyle={{
                  height: dataTableHistory.length > 0 ? "auto" : "100%",
                  padding: "0 20px",
                  boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
                  borderRadius: 16,
                }}
              >
                {loadingTableHistory ? (
                  <Loader />
                ) : dataTableHistory && dataTableHistory.length > 0 ? (
                  <Table
                    className="table-history-reward"
                    loading={{
                      indicator: <Loader />,
                      spinning: loadingTableHistory,
                    }}
                    columns={columns}
                    dataSource={dataTableHistory}
                    pagination={false}
                    scroll={{
                      y: 477,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                    }}
                  >
                    <div style={{ marginBottom: 23 }}>
                      <img
                        src={EmptyHistory}
                        style={{ width: 160, height: 140 }}
                        alt="Empty State History"
                      />
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: colorTextDesc,
                        lineHeight: isMobileVersion ? "normal" : "20px",
                      }}
                    >
                      {t(
                        "feature.feature_rewards.emtpy_state.no_rewards_redeemed",
                      )}
                    </div>
                  </div>
                )}
              </Card>
            </Col>
          </Row>
        )}
      </ConfigProvider>
    </div>
  );
};

export default RewardHistory;
