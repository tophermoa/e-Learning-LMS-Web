import { Card, Row, Col, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import LearningStatusItem from "../../../../../elements/LearningStatusItem";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";
import DropdownMobile from "../../../../../elements/DropdownMobile";
import { Loader } from "../../../../../../../../../components/Loader";

function ContentMobile({
  dataLearningStatusDetail,
  dropdownItem,
  filter,
  handleChange,
  isMobileVersion,
  isScallingVersion,
  loadingLearningStatusDetail,
  location,
  onSearch,
  openModal,
  setOpenModal,
  setValueSearch,
  sortDataModal,
}) {
  const { t, i18n } = useTranslation();

  const handleClicOpenModalListLearningStatus = (data) => {
    if (!isMobileVersion) return;

    setOpenModal(!openModal);
    sortDataModal(data);
  };

  return (
    <>
      <Row
        style={{
          ...styles.rowStyle,
          width: "100%",
        }}
        gutter={location.pathname === "/team-monitoring/team-profile" ? 0 : 12}
      >
        <Col
          span={location.pathname !== "/team-monitoring/team-profile" ? 24 : 24}
          style={styles.flexStart}
        >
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

        {/* {location.pathname !== "/team-monitoring/team-profile" && (
          <Col span={11} style={styles.flexEnd2}>
            <DropdownMobile
              isMobileVersion={isMobileVersion}
              isScallingVersion={isScallingVersion}
              onSelect={handleChange}
              options={dropdownItem}
              selectedItem={filter}
            />
          </Col>
        )} */}
      </Row>

      <Row
        style={{
          width: "100%",
          height: "calc(100vh - 128px)",
          overflowX: "auto",
        }}
      >
        <Col span={24}>
          <Card
            className="card-teamlearningstatusdetail-table-teammonitoring"
            style={{
              ...styles.cardStyle,
              // height: "auto",
            }}
            variant="outlined"
            styles={{
              body: styles.bodyStyle,
            }}
          >
            {" "}
            <LearningStatusItem
              dataSource={dataLearningStatusDetail}
              // dataSource={data}
              isMobileVersion={isMobileVersion}
              onClick={handleClicOpenModalListLearningStatus}
              isTeamProfile={
                location.pathname === "/team-monitoring/team-profile"
              }
              loading={loadingLearningStatusDetail}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default ContentMobile;
