import React, { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { Button, Table, Card, Image, Row, Col, Progress, Select } from "antd";
import { DownOutlined, UpOutlined } from "@ant-design/icons";
import useActions from "./hooks/useActions";

import { Loader } from "../../../../../../../components/Loader";
import ic_sendnotifdisabled from "../../../../../../../assets/images/svgs/ic_sendnotifdisabled_teammonitoring.svg";
import ic_email_helpcenter from "../../../../../../../assets/images/svgs/ic_email_helptopics.svg";

import {
  progressBarTeamMonitoring,
  progressCompleteColor,
} from "../../../../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

import styles from "./styles";

const SelectedProgramsDesktop = () => {
  const { t, i18n } = useTranslation();
  const [TMOutlet] = useOutletContext();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState([]);
  const [dataTableSelectedProgram, setDataTableSelectedProgram] = useState([]);
  const [filter, setFilter] = useState();
  const [filterOpen, setFilterOpen] = useState(false);

  const columns = [
    {
      title: "No.",
      dataIndex: "nomor",
      width: 80,
    },
    {
      title: t("feature.feature_tm.team_member"),
      dataIndex: "teammember",
    },
    {
      title: t("feature.feature_tm.progress"),
      dataIndex: "progression",
    },
    {
      title: t("feature.feature_tm.role"),
      dataIndex: "role",
      width: 220,
    },
    {
      title: "Overdue in a Month",
      dataIndex: "overdue",
      hidden: true,
    },
    {
      title: t("feature.feature_tm.last_access"),
      dataIndex: "lastaccess",
    },
    {
      title: "Email",
      dataIndex: "email",
      hidden: true,
    },
    {
      title: "Progress Number",
      dataIndex: "progress_number",
      hidden: true,
    },
  ].filter((item) => !item.hidden);

  const dropdownItem = [
    {
      value: "allprogress",
      label: <span data-index="0">{t("feature.feature_tm.all_progress")}</span>,
    },
    {
      value: "ongoing",
      label: <span data-index="1">{t("feature.feature_tm.ongoing")}</span>,
    },
    {
      value: "completed",
      label: <span data-index="2">{t("feature.feature_tm.completed")}</span>,
    },
  ];

  const { setHomeTitle, location } = TMOutlet;

  const { loadingSelectedProgram, dataSelectedProgram, dataOverviewSelected } =
    useActions(location, filter, setSelectedRowKeys, setSelectedRowData);

  const manipulateDataTable = () => {
    const result = [];
    for (let i = 0; i < dataSelectedProgram.length; i++) {
      result.push({
        key: i,
        nomor: i + 1,
        teammember: dataSelectedProgram[i].fullname,
        progression: (
          <>
            <Progress
              className="progress-table-selectedprogram"
              style={styles.paddingleft8}
              type="circle"
              strokeColor={progressBarTeamMonitoring}
              success={{
                percent: dataSelectedProgram[i].progress,
                strokeColor:
                  dataSelectedProgram[i].progress >= 100
                    ? progressCompleteColor
                    : progressBarTeamMonitoring,
              }}
              percent={dataSelectedProgram[i].progress}
              format={() => dataSelectedProgram[i].progress + "%"}
              size={39}
            />
          </>
        ),
        role: `
                    ${
                      dataSelectedProgram[i].role !== ""
                        ? dataSelectedProgram[i].role
                        : "-"
                    }
                `,
        overdue: (
          <>
            {dataSelectedProgram[i].end_date !== undefined &&
            dataSelectedProgram[i].end_date !== "" ? (
              dataSelectedProgram[i].days_left === "Overdue" ? (
                <>
                  <span style={styles.colorRed}>
                    {dataSelectedProgram[i].days_left}
                  </span>
                </>
              ) : dataSelectedProgram[i].days_left === "-" ? (
                dataSelectedProgram[i].days_left
              ) : (
                <>{dataSelectedProgram[i].days_left} days left</>
              )
            ) : (
              "-"
            )}
          </>
        ),
        lastaccess: `${dataSelectedProgram[i].last_access}`,
        email: dataSelectedProgram[i].email,
        progress_number: dataSelectedProgram[i].progress,
      });
    }

    setDataTableSelectedProgram(result);
  };

  useEffect(() => {
    if (dataOverviewSelected !== null && dataOverviewSelected !== undefined)
      setHomeTitle(dataOverviewSelected.program_name);
  }, [dataOverviewSelected]);

  useEffect(() => {
    if (loadingSelectedProgram === false) manipulateDataTable();
  }, [loadingSelectedProgram]);

  const onSelectChange = (newSelectedRowKeys, dataRow) => {
    // console.log('setSelectedRowData changed: ', dataRow);
    setSelectedRowData(dataRow);
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record, idx) => {
      const rowIndex = dataTableSelectedProgram.findIndex(
        (item) => item.key === record.key,
      );
      return {
        disabled: dataTableSelectedProgram[rowIndex].progress_number === 100, // if progress 100 then disabled selection
        name: "select-member-notification-team-monitoring",
        dataindex: rowIndex,
      };
    },
  };

  const handleChange = (value) => {
    setFilter(value);
  };

  const generateEmail = () => {
    const recipient = new Promise((resolve, reject) => {
      // join all selected email to 1 line
      const emailTo = selectedRowData.map((u) => u.email).join(";");
      resolve(emailTo);
    });

    recipient.then((res) => {
      const getProgramName = dataOverviewSelected.program_name;
      const programName = getProgramName.split(" ").join("%20");
      window.open(
        `mailto: ${res}?subject=Reminder%20Penyelesaian%20Program%20${programName}&body=**Tuliskan%20kalimat%20pemberitahuan%20kepada%20tim%20member%20Anda%20bahwa%20mereka%20harus%20segera%20menyelesaikan%20program%20terkait**`,
      );
    });
  };

  return (
    <Card
      className="card-selectedprogram-table-teammonitoring"
      style={styles.cardStyle}
      bordered={true}
      bodyStyle={styles.bodyStyle}
    >
      <Row style={styles.marginbottom20}>
        <Col span={12} style={styles.flexCenter}>
          <div style={styles.selectedMember}>
            {t("feature.feature_tm.selected_member")}: {selectedRowKeys.length}
          </div>
          <Button
            className={`btn-showdetaillearningstatus-teammonitoring ${
              selectedRowKeys.length === 0 && "disabled"
            }`}
            name="btn-send-notification-member-team-monitoring"
            disabled={selectedRowKeys.length > 0 ? false : true}
            style={styles.btnGenerateEmail}
            onClick={generateEmail}
          >
            <div style={styles.marginImg}>
              <Image
                preview={false}
                src={
                  selectedRowKeys.length > 0
                    ? ic_email_helpcenter
                    : ic_sendnotifdisabled
                }
              />
            </div>
            <span style={styles.lhnormal}>
              {t("feature.feature_tm.send_notification")}
            </span>
          </Button>
        </Col>
        <Col span={12} style={styles.dpdStyle}>
          <Select
            className="dropdown-filter-selected-program"
            name="dropdown-filter-detail-program-team-monitoring"
            defaultValue="allprogress"
            placement="bottomRight"
            size={"large"}
            style={{
              width: 187,
            }}
            onChange={handleChange}
            options={dropdownItem}
            onDropdownVisibleChange={(open) => setFilterOpen(!filterOpen)}
            suffixIcon={
              filterOpen ? (
                <UpOutlined style={styles.dpdIcon} />
              ) : (
                <DownOutlined style={styles.dpdIcon} />
              )
            }
          />
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <Table
            className={`table-selectedprogram-teammonitoring ${loadingSelectedProgram ? "table-loading" : ""}`}
            loading={{
              indicator: <Loader />,
              spinning: loadingSelectedProgram,
            }}
            rowSelection={rowSelection}
            columns={columns}
            dataSource={dataTableSelectedProgram}
            pagination={false}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default SelectedProgramsDesktop;
