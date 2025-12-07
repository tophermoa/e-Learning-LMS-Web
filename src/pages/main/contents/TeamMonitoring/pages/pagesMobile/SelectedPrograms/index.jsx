import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useOutletContext } from "react-router-dom";
import { Button, Card, Col, Image, Progress, Row, Select, Table } from "antd";
import { DownOutlined, UpOutlined } from "@ant-design/icons";

import ic_email_helpcenter from "../../../../../../../assets/images/svgs/ic_email_helptopics.svg";
import ic_sendnotifdisabled from "../../../../../../../assets/images/svgs/ic_sendnotifdisabled_teammonitoring.svg";
import { Loader } from "../../../../../../../components/Loader";

import useActions from "./hooks/useActions";
import { getColumns, manipulateDataTable } from "./utils";

import styles from "./styles";
import ContentMobile from "./elements/ContentMobile";

const SelectedPrograms = ({ isMobileVersion, isScallingVersion }) => {
  const { t, i18n } = useTranslation();

  const [TMOutlet] = useOutletContext();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRowData, setSelectedRowData] = useState([]);
  const [dataTableSelectedProgram, setDataTableSelectedProgram] = useState([]);
  const [filter, setFilter] = useState("allprogress");
  const [filterOpen, setFilterOpen] = useState(false);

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

  useEffect(() => {
    if (dataOverviewSelected !== null && dataOverviewSelected !== undefined)
      setHomeTitle(dataOverviewSelected.program_name);
  }, [dataOverviewSelected]);

  useEffect(() => {
    if (loadingSelectedProgram === false)
      setDataTableSelectedProgram(manipulateDataTable(dataSelectedProgram));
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

  return isMobileVersion ? (
    <ContentMobile
      isMobileVersion={isMobileVersion}
      isScallingVersion={isScallingVersion}
      dropdownItem={dropdownItem}
      filterOpen={filterOpen}
      generateEmail={generateEmail}
      handleDropdownChange={handleChange}
      filter={filter}
      setFilterOpen={setFilterOpen}
      selectedRowKeys={selectedRowKeys}
      dataSelectedProgram={dataSelectedProgram}
      setSelectedRowData={setSelectedRowData}
      setSelectedRowKeys={setSelectedRowKeys}
      loadingSelectedProgram={loadingSelectedProgram}
    />
  ) : (
    <Card
      className="card-selectedprogram-table-teammonitoring"
      style={styles.cardStyle}
      variant="outlined"
      styles={{
        body: styles.bodyStyle,
      }}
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
            className="table-selectedprogram-teammonitoring"
            loading={{
              indicator: <Loader />,
              spinning: loadingSelectedProgram,
            }}
            rowSelection={rowSelection}
            columns={getColumns(t)}
            dataSource={dataTableSelectedProgram}
            pagination={false}
          />
        </Col>
      </Row>
    </Card>
  );
};

export default SelectedPrograms;
