import { useTranslation } from "react-i18next";
import { Button, Card, Col, Image, Progress, Row, List, Checkbox } from "antd";
import { DownOutlined, UpOutlined, LoadingOutlined } from "@ant-design/icons";

import ic_email_helpcenter_white from "../../../../../../../../../assets/images/svgs/ic_email_helptopics_white.svg";
import ic_sendnotifdisabled from "../../../../../../../../../assets/images/svgs/ic_sendnotifdisabled_teammonitoring.svg";
import {
  progressBarCircle,
  progressCompleteColor,
} from "../../../../../../../../../config/constant/color/index";

import styles from "./styles";
import DropdownMobile from "../../../../../elements/DropdownMobile";
import { Loader } from "../../../../../../../../../components/Loader";

function ContentMobile({
  isMobileVersion,
  isScallingVersion,
  generateEmail,
  handleDropdownChange,
  filter,
  dropdownItem,
  selectedRowKeys,
  dataSelectedProgram,
  setSelectedRowData,
  setSelectedRowKeys,
  loadingSelectedProgram,
}) {
  const { t, i18n } = useTranslation();

  const onSelectChange = (newSelectedRowKeys, dataRow, e) => {
    if (e.target.checked) {
      setSelectedRowData((prevState) => {
        if (
          prevState.find((v) => v.user_id === dataRow.user_id) !== undefined
        ) {
          return [...prevState];
        }

        return [...prevState, dataRow];
      });

      setSelectedRowKeys((prevState) => {
        if (prevState.find((v) => v === newSelectedRowKeys) !== undefined) {
          return [...prevState];
        }

        return [...prevState, newSelectedRowKeys];
      });
    } else {
      setSelectedRowData((prevState) => {
        const filteredData = prevState.filter(
          (v) => v.user_id !== dataRow.user_id,
        );

        return filteredData;
      });

      setSelectedRowKeys((prevState) => {
        const filteredData = prevState.filter((v) => v !== newSelectedRowKeys);

        return filteredData;
      });
    }
  };

  return (
    <div style={{ lineHeight: "normal", width: "100%" }}>
      <Row
        style={isMobileVersion ? styles.paddingMobile : styles.marginbottom20}
      >
        {/* <Col span={12} style={styles.dpdStyle}>
          <h2
            style={styles.ongoingTeamTitle}
            text-title="text-title-ongoing-team-program-team-monitoring-mobile"
          >
            {t("feature.feature_tm.selected_member")}: {selectedRowKeys.length}
          </h2>
        </Col> */}

        {/* <Col span={12} style={styles.flexEnd}> */}
        <Col span={12} style={styles.flexCenter}>
          {/* <div style={styles.selectedMember}>
            {t("feature.feature_tm.selected_member")}: {selectedRowKeys.length}
          </div> */}
          <Button
            className={`btn-showdetaillearningstatus-teammonitoring btn-showdetaillearningstatus-teammonitoring-mobile ${
              selectedRowKeys.length === 0 && "disabled"
            }`}
            name="btn-send-notification-member-team-monitoring"
            disabled={selectedRowKeys.length > 0 ? false : true}
            style={styles.btnGenerateEmail}
            onClick={generateEmail}
          >
            <div
              style={{
                ...styles.marginImg,
                width: 12,
              }}
            >
              <Image
                preview={false}
                src={
                  selectedRowKeys.length > 0
                    ? ic_email_helpcenter_white
                    : ic_sendnotifdisabled
                }
                width={12}
              />
            </div>
            <span style={styles.lhnormal}>
              {t("feature.feature_tm.send_notification_mobile")}
            </span>
          </Button>
        </Col>

        <Col span={12} style={styles.dpdStyle}>
          <DropdownMobile
            isMobileVersion={isMobileVersion}
            isScallingVersion={isScallingVersion}
            onSelect={handleDropdownChange}
            options={dropdownItem}
            selectedItem={filter}
          />
        </Col>
      </Row>

      <Row>
        {/* <h2
          style={styles.ongoingTeamTitle}
          text-title="text-title-ongoing-team-program-team-monitoring-mobile"
        >
          {t("feature.feature_tm.selected_member")}: {selectedRowKeys.length}
        </h2> */}

        <Card
          className="card-selectedprogram-table-teammonitoring"
          style={styles.cardStyle}
          variant="outlined"
          styles={{
            body: styles.bodyStyle,
          }}
        >
          <List
            className="limit-list text-start w-100 list-team-learning-status"
            itemLayout="horizontal"
            dataSource={dataSelectedProgram}
            size="medium"
            // loading={loadingSelectedProgram}
            loading={{
              spinning: loadingSelectedProgram,
              indicator: <Loader />,
            }}
            renderItem={(item, index) => (
              <List.Item
                style={{
                  margin: 0,
                }}
                key={index}
                data-id={index}
                id="list-data-team-learning-status-teammonitoring"
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Checkbox
                    onChange={(e) => onSelectChange(index, item, e)}
                    value={index}
                    className="checkbox-selected-program"
                    disabled={item.progress === 100} // if progress 100 then disabled selection
                    style={{
                      visibility: item.progress === 100 ? "hidden" : "visible",
                      width: 24,
                    }}
                  />
                  <div>
                    <span
                      style={{
                        fontSize: "14px",
                        marginBottom: 2,
                        display: "block",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        textWrapMode: "nowrap",
                        width: "54vw",
                        height: "20px",
                        lineHeight: "16px",
                        fontWeight: "400",
                      }}
                      className="break-dots-first-line"
                    >
                      {item.fullname}
                    </span>

                    <div style={styles.size12}>
                      <span style={styles.totalOngoing}>
                        {item.role || "-"}
                      </span>
                    </div>

                    <div style={styles.size12}>
                      <span style={styles.totalOngoing}>
                        {t("feature.feature_tm.last_access")}{" "}
                        {item.last_access || "-"}
                      </span>
                    </div>
                  </div>
                </div>

                <Progress
                  className="progress-table-selectedprogram"
                  style={styles.paddingleft8}
                  type="circle"
                  strokeColor={progressBarCircle}
                  success={{
                    percent: item.progress,
                    strokeColor: progressCompleteColor,
                    // item.progress >= 100
                    //   ? progressCompleteColor
                    //   : progressBarCircle,
                  }}
                  percent={item.progress}
                  format={() => item.progress + "%"}
                  size={46}
                />
              </List.Item>
            )}
          />
        </Card>
      </Row>
    </div>
  );
}

export default ContentMobile;
