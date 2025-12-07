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
} from "antd";
import {
  CloseOutlined,
  SearchOutlined,
  DownOutlined,
  UpOutlined,
} from "@ant-design/icons";
import ic_info_teamprofile from "../../../../../../../assets/images/svgs/ic_info_teamprofile.svg";
import useActions from "./hooks/useActions";
import { Loader } from "../../../../../../../components/Loader";
import DropdownRole from "../../../../../../../components/DropdownRole";

// for translate
import { useTranslation } from "react-i18next";

import {
  progressBarCircle,
  progressCompleteColor,
} from "../../../../../../../config/constant/color/index";

import styles from "./styles";

import ContentMobile from "./elements/ContentMobile";

const TeamLearningStatusDetail = ({ isMobileVersion, isScallingVersion }) => {
  const { t, i18n } = useTranslation();
  const [TMOutlet] = useOutletContext();
  const [dataTableLearningStatusDetail, setDataTableLearningStatusDetail] =
    useState([]);
  const [filter, setFilter] = useState("allprogress");
  const [openModal, setOpenModal] = useState(false);
  const [dataModal, setDataModal] = useState();
  const [valueSearch, setValueSearch] = useState("");
  const [valueDpdRole, setValueDpdRole] = useState("role");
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

  const titleRoleCondition = (valueRole) => {
    switch (valueRole) {
      case "directorate":
        return t("feature.feature_tm.directorate");
      case "division":
        return t("feature.feature_tm.division");
      case "department":
        return t("feature.feature_tm.department");
      case "group":
        return t("feature.feature_tm.group");
      case "role":
        return t("feature.feature_tm.role");
      default:
        return t("feature.feature_tm.role");

      // case 'unit': return 'Unit';
      // case 'sub_unit': return 'Sub Unit';
      // case 'role': return 'Role';
      // default: return 'Role';
    }
  };

  const columns = [
    {
      title: "No.",
      dataIndex: "nomor",
      width: 80,
    },
    {
      title: t("feature.feature_tm.name"),
      dataIndex: "teammember",
      width: 300,
    },
    {
      title: t("feature.feature_tm.ongoing_program"),
      dataIndex: "ongoingprogram",
      width: 300,
    },
    {
      title: titleRoleCondition(valueDpdRole),
      dataIndex: "role",
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters,
        close,
      }) => (
        <>
          <DropdownRole confirm={confirm} setValueDpdRole={setValueDpdRole} />
        </>
      ),
    },
  ];

  const { loadingLearningStatusDetail, dataLearningStatusDetail } = useActions(
    location,
    filter,
    valueSearch,
  );

  const onSearch = (searchValue) => {
    setValueSearch(searchValue);
  };

  const manipulateDataTable = () => {
    const result = [];
    for (let i = 0; i < dataLearningStatusDetail.length; i++) {
      result.push({
        key: i,
        nomor: i + 1,
        teammember: (
          <>
            <Link
              to={`/team-monitoring/member/profile/${dataLearningStatusDetail[i].user_id}`}
              name="btn-detailprofile-team-monitoring"
              className="btn-link-detailprofile-team-monitoring"
              style={styles.marginleft5}
            >
              {dataLearningStatusDetail[i].fullname}
            </Link>
          </>
        ),
        ongoingprogram: (
          <>
            <div style={styles.width40}>
              <div style={styles.flexEnd}>
                {dataLearningStatusDetail[i].total_ongoing > 0 ? (
                  <>
                    <span style={styles.marginright10}>
                      {dataLearningStatusDetail[i].total_ongoing} Program
                    </span>
                    <img
                      className="ic_info_teamprofile"
                      name="icon-info-team-profile-team-monitoring"
                      src={ic_info_teamprofile}
                      style={styles.icInfoTeamProfile}
                      onClick={(e) => {
                        setOpenModal(!openModal);
                        sortDataModal(dataLearningStatusDetail[i]);
                      }}
                      alt=""
                    />
                    {/* <InfoCircleOutlined style={{color:"#F16F24",fontSize:"24px"}} onClick={(e) => {setOpenModal(!openModal);sortDataModal(dataLearningStatusDetail[i]);}} /> */}
                  </>
                ) : (
                  <>-</>
                )}
              </div>
            </div>
          </>
        ),
        role: `
                    ${
                      dataLearningStatusDetail[i][valueDpdRole] !== ""
                        ? dataLearningStatusDetail[i][valueDpdRole]
                        : "-"
                    }
                `,
      });
    }

    setDataTableLearningStatusDetail(result);
  };

  const sortDataModal = (data) => {
    const dataSort = data.journeys.sort(
      (first, sec) => first.progress - sec.progress,
    );

    data.journeys = dataSort;
    setDataModal(data);
  };

  const handleChange = (value) => {
    setFilter(value);
  };

  useEffect(() => {
    setHomeTitle(t("feature.feature_tm.team_profile"));
  }, []);

  useEffect(() => {
    if (valueDpdRole !== "") manipulateDataTable();
  }, [valueDpdRole]);

  useEffect(() => {
    if (loadingLearningStatusDetail === false) manipulateDataTable();
  }, [loadingLearningStatusDetail]);

  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "Roboto",
          borderRadiusLG: isMobileVersion ? "12px" : "24px",
        },
      }}
    >
      {isMobileVersion ? (
        <ContentMobile
          dataLearningStatusDetail={dataLearningStatusDetail}
          dropdownItem={dropdownItem}
          filterOpen={filterOpen}
          filter={filter}
          handleChange={handleChange}
          isMobileVersion={isMobileVersion}
          isScallingVersion={isScallingVersion}
          loadingLearningStatusDetail={loadingLearningStatusDetail}
          location={location}
          onSearch={onSearch}
          openModal={openModal}
          setFilterOpen={setFilterOpen}
          setOpenModal={setOpenModal}
          setValueSearch={setValueSearch}
          sortDataModal={sortDataModal}
        />
      ) : (
        <Card
          className="card-teamlearningstatusdetail-table-teammonitoring"
          style={styles.cardStyle}
          variant="outlined"
          styles={{
            body: styles.bodyStyle,
          }}
        >
          <Row style={styles.rowStyle}>
            <Col span={12} style={styles.flexStart}>
              <Input
                className="search-table"
                name="search-name-team-monitoring"
                style={styles.inputStyle}
                size="large"
                onPressEnter={(e) => onSearch(e.target.value)}
                onChange={(e) => setValueSearch(e.target.value)}
                placeholder={t("feature.feature_tm.search_name")}
                prefix={<SearchOutlined />}
              />
            </Col>
            <Col span={12} style={styles.flexEnd2}>
              <Select
                name="dropdown-filter-detail-program-team-monitoring"
                className="dropdown-filter-detail-program"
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
                    <UpOutlined style={styles.dpdIcStyle} />
                  ) : (
                    <DownOutlined style={styles.dpdIcStyle} />
                  )
                }
              />
            </Col>
          </Row>
          <Row>
            <Col span={24}>
              <Table
                className="table-teamprofile-teammonitoring"
                loading={{
                  indicator: <Loader />,
                  spinning: loadingLearningStatusDetail,
                }}
                columns={columns}
                dataSource={dataTableLearningStatusDetail}
                pagination={false}
              />
            </Col>
          </Row>
        </Card>
      )}

      <Modal
        className={
          isMobileVersion
            ? "modal-detail-all-program modal-detail-all-program-mobile"
            : "modal-detail-all-program"
        }
        open={openModal}
        closeIcon={
          <div
            style={styles.closeWrapper(isMobileVersion)}
            id="btn-modal-close-info-list-program-team-profile"
          >
            <CloseOutlined style={styles.icClose} />
          </div>
        }
        width={
          isMobileVersion ? (isScallingVersion ? `${462 * 0.9}px` : "90%") : 462
        }
        onCancel={() => {
          setOpenModal(!openModal);
        }}
        transitionName="ant-fade"
        keyboard
        centered
        footer={false}
        style={{ borderRadius: isMobileVersion ? "12px" : "24px" }}
        title={
          dataModal !== undefined && dataModal !== null ? (
            <div style={isMobileVersion ? { padding: "0 18px" } : {}}>
              {dataModal.fullname}
            </div>
          ) : (
            ""
          )
        }
      >
        {dataModal !== undefined && dataModal !== null ? (
          <>
            <div style={styles.titleOngoingWrap(isMobileVersion)}>
              <span style={styles.onGoingCount}>
                {t("feature.feature_tm.ongoing_program")} (
                {dataModal.total_ongoing})
              </span>
            </div>

            {!isMobileVersion && <Divider style={styles.dividerStyle} />}

            <div style={styles.dataModalWrap(isMobileVersion)}>
              {dataModal.journeys.length > 0
                ? dataModal.journeys.map((item, index) =>
                    item.is_completed < 1 ? (
                      <div
                        className="list-program-ongoing-team-profile"
                        key={index}
                        style={{
                          marginBottom:
                            index < dataModal.journeys.length - 1
                              ? isMobileVersion
                                ? 12
                                : "10px"
                              : 0,
                          display: "flex",
                          alignItems: "center",
                          paddingRight: isMobileVersion ? 8 : "26px",
                        }}
                      >
                        {/* program progress circle */}
                        <Progress
                          type="circle"
                          strokeColor={
                            isMobileVersion
                              ? progressCompleteColor
                              : progressBarCircle
                          }
                          percent={item.progress}
                          size={isMobileVersion ? 43 : 40}
                        />
                        <span style={styles.programNameStyle(isMobileVersion)}>
                          {/* program name */}
                          {item.name}
                        </span>
                      </div>
                    ) : null,
                  )
                : null}
            </div>
          </>
        ) : null}
      </Modal>
    </ConfigProvider>
  );
};

export default TeamLearningStatusDetail;
