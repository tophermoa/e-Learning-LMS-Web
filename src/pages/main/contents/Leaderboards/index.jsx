import React, { useEffect, useMemo, useState } from "react";
import {
  ConfigProvider,
  Row,
  Col,
  Image,
  Card,
  Avatar,
  Select,
  Button,
  Modal,
  Input,
  List,
  Typography,
} from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  DownOutlined,
  UpOutlined,
  CloseOutlined,
  SearchOutlined,
  CheckOutlined,
} from "@ant-design/icons";
import HomeTitle from "../../../../components/HomeTitle/index";
const { Text } = Typography;

import defaultImage from "../../../../assets/images/png/general/img_thumb_default.png";
import Medalion1 from "../../../../assets/images/svgs/ic_medalion1_leaderboards.svg";
import Medalion2 from "../../../../assets/images/svgs/ic_medalion2_leaderboards.svg";
import Medalion3 from "../../../../assets/images/svgs/ic_medalion3_leaderboards.svg";
import Medalion1Mobile from "../../../../assets/images/svgs/ic_medalion1_leaderboards_mobile.svg";
import Medalion2Mobile from "../../../../assets/images/svgs/ic_medalion2_leaderboards_mobile.svg";
import Medalion3Mobile from "../../../../assets/images/svgs/ic_medalion3_leaderboards_mobile.svg";
import EmptyLeaderboards from "../../../../assets/images/svgs/ic_empty_leaderboards.svg";
import { Loader } from "../../../../components/Loader";

import useActions from "./hooks/useActions";

// for translate
import { useTranslation } from "react-i18next";

import { orgranizationLevel } from "../../../../config/constant/role/leaderboards/index";

// import styles
import styles from "./styles";
import {
  ColorPrimary,
  ColorSecondary,
  columnTitleLeaderboards,
  colorAlertRedDark,
  iconGeneralBackground,
  backgroundCard,
  colorTextDesc,
  textUserPhoto,
  colorTextTitle,
  whiteColor,
  colorTextTitleMobile,
  colorTextList,
} from "../../../../config/constant/color/index";
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";
import LeaderboardRank from "./LeaderboardRank";

const { Meta } = Card;

const ProgramSelectorModal = ({
  visible,
  onClose,
  onSelect,
  isMobileVersion,
  isScallingVersion,
  options,
  loadingChildOptionsProgram,
  defaultJourney,
  selectedProgramOnInput,
  t,
}) => {
  const [searchText, setSearchText] = useState("");
  const [selectedProgram, setSelectedProgram] = useState("");
  const [optionsProgramList, setOptionsProgramList] = useState([]);

  useEffect(() => {
    if (options.length > 0) {
      const programList = options.map((item) => item.journey_name);
      if (programList.length > 0) {
        setOptionsProgramList(programList);
      }
    }
  }, [options]);

  useEffect(() => {
    if (visible) {
      setSearchText("");
      setSelectedProgram(selectedProgramOnInput);
    }
  }, [visible]);

  const filtered =
    optionsProgramList.length > 0 &&
    optionsProgramList.filter((program) =>
      program.toLowerCase().includes(searchText.toLowerCase()),
    );

  const handleSelect = (item) => {
    setSelectedProgram(item);
    onSelect(item);
    onClose();
  };

  return (
    <Modal
      open={visible}
      footer={null}
      closeIcon={
        <CloseOutlined
          style={{ color: colorTextTitleMobile, width: "13px", height: "13px" }}
        />
      }
      onCancel={onClose}
      centered
      bodyStyle={{ maxHeight: "90vh", borderRadius: "16px" }}
      className="modal-select-program"
      maskClosable={false}
      transitionName="ant-fade"
      width={
        isMobileVersion ? "90%" : isScallingVersion ? `${585 * 0.9}px` : "90%"
      }
      keyboard
      closable={true}
      style={{ borderRadius: "16px" }}
    >
      <h3
        style={{
          textAlign: "left",
          fontSize: 18,
          fontWeight: 500,
          color: colorTextTitleMobile,
          marginBottom: 0,
          padding: "24px 24px 0 24px",
        }}
      >
        {t("feature.feature_leaderboards.header.select_program")}
      </h3>
      <div style={{ padding: "0 24px" }}>
        <Input
          placeholder={t("feature.feature_leaderboards.header.search_program")}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            margin: "18px 0 18px 0",
            background: "#FFFFFF 0% 0% no-repeat padding-box",
            border: "1px solid #E5E5E6",
            borderRadius: "20px",
            height: 40,
          }}
          prefix={
            <SearchOutlined style={{ fontSize: 14, color: colorTextList }} />
          }
          className="input-search-program"
          value={searchText}
        />
      </div>
      <List
        dataSource={filtered}
        className="option-program"
        style={{
          maxHeight: "60vh",
          overflowY: "auto",
          padding: "0px 24px 24px 24px",
        }}
        renderItem={(item) => (
          <List.Item
            onClick={() => handleSelect(item)}
            style={{
              cursor: "pointer",
              background: "transparent",
              flexWrap: "nowrap",
            }}
          >
            <Text
              type={item === selectedProgram ? "success" : undefined}
              style={{ maxWidth: "100%" }}
            >
              {item}
            </Text>
            {item === selectedProgram && (
              <CheckOutlined
                style={{
                  color: ColorPrimary,
                  width: "15px",
                  height: "11px",
                }}
              />
            )}
          </List.Item>
        )}
      />
    </Modal>
  );
};

const SelectCompanyModal = ({
  visible,
  onClose,
  onSelect,
  isMobileVersion,
  isScallingVersion,
  options,
  selectedCompany,
  t,
}) => {
  const [selected, setSelected] = useState();
  const [companyList, setCompanyList] = useState([]);

  useEffect(() => {
    if (options.length > 0) {
      const remappingCompanyList = options.map((item) =>
        item.label.props.children
          .map((part) => part.trim())
          .filter((part) => part !== "")
          .join(" "),
      );
      if (remappingCompanyList.length > 0) {
        setCompanyList(remappingCompanyList);
      }
    }
  }, [options]);

  useEffect(() => {
    if (visible) {
      setSelected(selectedCompany);
    }
  }, [visible]);

  const handleSelect = (item) => {
    setSelected(item);
    onSelect(item);
    onClose();
  };

  return (
    <Modal
      open={visible}
      footer={null}
      closeIcon={
        <CloseOutlined
          style={{ color: colorTextTitleMobile, width: "13px", height: "13px" }}
        />
      }
      onCancel={onClose}
      centered
      bodyStyle={{ maxHeight: "90vh", borderRadius: "16px" }}
      className="modal-select-program"
      maskClosable={false}
      transitionName="ant-fade"
      width={
        isMobileVersion ? "90%" : isScallingVersion ? `${585 * 0.9}px` : "90%"
      }
      keyboard
      closable={true}
      style={{ borderRadius: "16px" }}
    >
      <h3
        style={{
          textAlign: "left",
          fontSize: 18,
          fontWeight: 500,
          color: colorTextTitleMobile,
          marginBottom: 0,
          padding: "24px 24px 0 24px",
        }}
      >
        {t("feature.feature_leaderboards.header.select_organization_level")}
      </h3>
      <List
        dataSource={companyList}
        className="option-company"
        style={{
          maxHeight: "60vh",
          overflowY: "auto",
          marginTop: "16px",
          padding: "0px 24px 24px 24px",
        }}
        renderItem={(item) => (
          <List.Item
            onClick={() => handleSelect(item)}
            style={{
              cursor: "pointer",
              background: "transparent",
              flexWrap: "nowrap",
            }}
          >
            <Text
              type={item === selected ? "success" : undefined}
              style={{ maxWidth: "100%" }}
            >
              {item}
            </Text>
            {item === selected && (
              <CheckOutlined
                style={{
                  color: ColorPrimary,
                  width: "15px",
                  height: "11px",
                }}
              />
            )}
          </List.Item>
        )}
      />
    </Modal>
  );
};

const Leaderboards = () => {
  const { t, i18n } = useTranslation();
  const profileUserData = useSelector(
    (state) => state.leaderboard.profileUserData,
  );
  const [childProgramOption, setChildProgramOption] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterOrg, setResultFilterOrg] = useState([]);
  const [loadingChildOptionsProgram, setLoadingChildProgramOption] =
    useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProgramOnInput, setSelectedProgramOnInput] = useState("");
  const [modalVisibleCompany, setModalVisibleCompany] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [loadingMobile, setLoadingMobile] = useState(false);

  const screens = useBreakpoint();
  const isMobileVersion = screens.xs;
  const isScallingVersion =
    (window.innerWidth <= 991 && window.innerWidth >= 768) ||
    window.innerWidth === 581;

  const {
    loadingLeader,
    dataColumnLeft,
    dataColumnRight,
    dataTop3,
    yourRank,
    optionJourney,
    defaultJourney,
    loadingDpdProgram,
    jsonFilter,
    setJsonFilter,
    loadingAll,
  } = useActions();

  const numberWithDot = (x) => {
    if (x !== null && x !== undefined) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
  };

  const styleNotEmpty = {};

  const styleEmpty = {
    height: "100%",
    display: "flex",
    flexDirection: "column",
  };

  const handleChangeProgram = (value) => {
    console.log(`selected ${value}`);
    setJsonFilter((prevState) => {
      return {
        ...prevState,
        filtPro: value,
        filtOrg: "company",
      };
    });
  };

  const handleChangeProgramMobile = (value) => {
    const getJourneyId = optionJourney.find(
      (option) => option.journey_name === value,
    );
    setJsonFilter((prevState) => {
      return {
        ...prevState,
        filtPro: getJourneyId.journey_id,
        filtOrg: "company",
      };
    });
  };

  const handleChangeOrg = (value) => {
    console.log(`selected ${value}`);
    setJsonFilter((prevState) => {
      return {
        ...prevState,
        filtOrg: value,
      };
    });
  };

  const handleChangeOrgMobile = (value) => {
    const getCompanySelected = filterOrg.find(
      (option) =>
        option.label.props.children
          .map((part) => part.trim())
          .filter((part) => part !== "")
          .join(" ") === value,
    );

    setJsonFilter((prevState) => {
      return {
        ...prevState,
        filtOrg: getCompanySelected.value,
      };
    });
  };

  const opt = [
    {
      label: (
        <span style={{ fontSize: 16, fontWeight: 500, color: colorTextDesc }}>
          {t("feature.feature_leaderboards.header.select_program")}
        </span>
      ),
      title: "SelectProgram",
      options: childProgramOption,
    },
  ];

  const optOrg = [
    {
      label: (
        <span style={{ fontSize: 16, fontWeight: 500, color: colorTextDesc }}>
          {t("feature.feature_leaderboards.header.select_organization_level")}
        </span>
      ),
      title: "SelectProgram",
      options: [
        {
          label: (
            <span data-index={0}>
              {t("feature.feature_leaderboards.header.company_level")} -{" "}
              {profileUserData.company !== "" && profileUserData.company !== null
                ? profileUserData.company.toString()
                : ""}
            </span>
          ),
          value: "company",
        },
        {
          label: (
            <span data-index={1}>
              {t("feature.feature_leaderboards.header.directorate_level")} -{" "}
              {profileUserData.directorate !== ""
                ? profileUserData.directorate.toString()
                : ""}
            </span>
          ),
          value: "directorate",
        },
        {
          label: (
            <span data-index={2}>
              {t("feature.feature_leaderboards.header.division_level")} -{" "}
              {profileUserData.division !== ""
                ? profileUserData.division.toString()
                : ""}
            </span>
          ),
          value: "division",
        },
        {
          label: (
            <span data-index={3}>
              {t("feature.feature_leaderboards.header.department_level")} -{" "}
              {profileUserData.department !== ""
                ? profileUserData.department.toString()
                : ""}
            </span>
          ),
          value: "department",
        },
        {
          label: (
            <span data-index={4}>
              {t("feature.feature_leaderboards.header.group_level")} -{" "}
              {profileUserData.group !== ""
                ? profileUserData.group.toString()
                : ""}
            </span>
          ),
          value: "group",
        },
        {
          label: (
            <span data-index={5}>
              {t("feature.feature_leaderboards.header.role")} -{" "}
              {profileUserData.role !== ""
                ? profileUserData.role.toString()
                : ""}
            </span>
          ),
          value: "role",
        },
      ],
    },
  ];

  const createDropdownProgram = (list) => {
    setLoadingChildProgramOption(true);

    const optionChildList = [].concat(
      ...list.map((dataItem, index) => {
        return {
          label: <span data-index={index}>{dataItem.journey_name}</span>,
          value: parseInt(dataItem.journey_id),
        };
      }),
    );

    setChildProgramOption([...optionChildList]);
    setLoadingChildProgramOption(false);
  };

  useEffect(() => {
    if (optionJourney.length > 0) {
      createDropdownProgram(optionJourney);
      if (isMobileVersion || isScallingVersion) {
        const selectedOption = optionJourney.find(
          (option) => option.journey_id === defaultJourney,
        );
        if (selectedOption) {
          setSelectedProgramOnInput(selectedOption.journey_name);
        }
      }
    }
  }, [optionJourney]);

  useEffect(() => {
    if (loadingDpdProgram === false) {
      const orgranizationLevelName = orgranizationLevel.map((item, index) => {
        return item.level.toLowerCase();
      });

      const filterOrg = optOrg[0].options.filter((obj) => {
        const Org = obj.value;

        if (obj.value !== undefined) {
          if (orgranizationLevelName.indexOf(Org.toLowerCase()) > -1) {
            return obj;
          }
        } else {
          return obj;
        }
      });
      setResultFilterOrg(filterOrg);

      //selected company default
      if (isMobileVersion || isScallingVersion) {
        const selectedOption = filterOrg.find(
          (option) => option.value === "company",
        );
        if (selectedOption) {
          setSelectedCompany(
            selectedOption.label.props.children
              .map((part) => part.trim())
              .filter((part) => part !== "")
              .join(" "),
          );
        }
      }
    }
  }, [loadingDpdProgram]);

  const RenderLeaderboardNotAvailable = (
    <div
      style={{
        width: "100%",
        margin: "0 auto",
        position: "absolute",
        top: optionJourney && optionJourney.length > 0 ? "50%" : "55%",
        left: "50%",
        transform: "translate(-50%, -50%)",
      }}
    >
      <div style={{ marginBottom: 24 }}>
        <img
          src={EmptyLeaderboards}
          style={{ width: 160, height: 135 }}
          alt="Empty State Leaderboards"
        />
      </div>
      <div
        style={{
          lineHeight: "normal",
          fontSize: 14,
          fontWeight: 500,
          color: colorTextDesc,
        }}
      >
        {t(
          "feature.feature_leaderboards.empty_state.leaderboard_not_available",
        )}
      </div>
    </div>
  );

  const concatenatedData = useMemo(() => {
    return [...dataColumnLeft, ...dataColumnRight];
  }, [dataColumnLeft, dataColumnRight]);

  const contentLeaderboardMobile = (
    <div>
      <div
        className="row-header-leaderboards"
        style={{
          borderRadius: "0px 0px 16px 16px",
          height: "105px",
          padding: "20px 18px 0 18px",
          width: "100%",
          position: "sticky",
          top: "0px",
          zIndex: 4,
          lineHeight: "normal",
        }}
      >
        <Row
          direction="vertical"
          style={{
            gap: "12px",
            flexDirection: "column",
            alignContent: "start",
            alignItems: "normal",
          }}
        >
          <Col style={{ height: 21, width: "fit-content" }}>
            <div
              onClick={() => setModalVisible(true)}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <span
                className="break-dots-first-line"
                style={{
                  textAlign: "left",
                  fontSize: 18,
                  fontWeight: 500,
                  color: whiteColor,
                  paddingRight: 8,
                  lineHeight: "21px",
                  overflow: "hidden",
                  maxWidth: "100%",
                  width: "100%",
                  flex: "1 1 0%",
                  minWidth: 0,
                  fontVariantLigatures: "none",
                  fontFeatureSettings: "liga 0",
                  wordBreak: "break-all",
                }}
              >
                {selectedProgramOnInput}
              </span>
              <DownOutlined
                style={{
                  color: backgroundCard,
                  fontSize: 14,
                }}
              />
            </div>
            <ProgramSelectorModal
              visible={modalVisible}
              onClose={() => setModalVisible(false)}
              onSelect={(program) => {
                handleChangeProgramMobile(program);
                setSelectedProgramOnInput(program);
              }}
              isMobileVersion={isMobileVersion}
              isScallingVersion={isScallingVersion}
              options={optionJourney}
              loadingChildOptionsProgram={loadingChildOptionsProgram}
              defaultJourney={defaultJourney}
              selectedProgramOnInput={selectedProgramOnInput}
              t={t}
            />
          </Col>
          <Col
            style={{
              background: "#FFFFFF4D 0% 0% no-repeat padding-box",
              borderRadius: "8px",
              padding: "10px",
              height: 36,
              width: "fit-content",
            }}
          >
            <div
              onClick={() => setModalVisibleCompany(true)}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <span
                className="break-dots-first-line"
                style={{
                  textAlign: "left",
                  fontSize: 14,
                  fontWeight: 400,
                  color: whiteColor,
                  marginRight: 8,
                  lineHeight: "16px",
                  overflow: "hidden",
                  wordBreak: "break-all",
                }}
              >
                {selectedCompany}
              </span>
              <DownOutlined
                style={{
                  color: backgroundCard,
                  fontSize: 14,
                }}
              />
            </div>
            <SelectCompanyModal
              visible={modalVisibleCompany}
              onClose={() => setModalVisibleCompany(false)}
              onSelect={(program) => {
                handleChangeOrgMobile(program);
                setSelectedCompany(program);
              }}
              isMobileVersion={isMobileVersion}
              isScallingVersion={isScallingVersion}
              options={filterOrg}
              selectedCompany={selectedCompany}
              t={t}
            />
          </Col>
        </Row>
      </div>

      {dataTop3 && dataTop3.length > 0 ? (
        <Row
          style={{
            width: "100%",
            position: "relative",
            marginTop: "-12px",
          }}
        >
          <div
            className="header-podium"
            style={{ width: "100%", height: 80 }}
          ></div>
          <div
            className="leaderboards-wrapper"
            style={{
              width: "100%",
            }}
          >
            <div
              className="podium-wrapper"
              style={{
                marginBottom: 20,
                marginTop: -72,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexDirection: "row",
                  justifyContent: "center",
                  maxWidth: "calc(100% - 36px)",
                  margin: "0 auto",
                  gap: "12px",
                  width: "100%",
                  flexFlow: "nowrap",
                }}
              >
                <div
                  className="podium"
                  name="square-podium-2-leaderboards"
                  style={{
                    marginTop: "19px",
                    flex: "1 1 0",
                    maxWidth: "120px",
                    minWidth: "80px",
                    aspectRatio: "3 / 4",
                  }}
                >
                  <Card
                    bordered={false}
                    style={{
                      visibility:
                        dataTop3[1] !== undefined && dataTop3[1] !== null
                          ? "visible"
                          : "hidden",
                      // width: 110,
                      width: "100%",
                      height: 119,
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      background: "#FFFFFF 0% 0% no-repeat padding-box",
                      borderTopRightRadius: 14,
                      borderTopLeftRadius: 14,
                      boxShadow: "none",
                      position: "relative",
                    }}
                    bodyStyle={{
                      // width: 110,
                      width: "100%",
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      padding: 0,
                      borderTopRightRadius: 14,
                      borderTopLeftRadius: 14,
                      height: 119,
                    }}
                  >
                    {dataTop3[1] !== undefined && dataTop3[1] !== null ? (
                      <div
                        style={{
                          padding: "8px 8px 0 8px",
                          background: backgroundCard,
                          borderTopRightRadius: 14,
                          borderTopLeftRadius: 14,
                        }}
                      >
                        <div style={{ marginBottom: 4 }}>
                          <Avatar
                            size={46}
                            src={dataTop3[1].picture}
                            style={{
                              backgroundColor: ColorPrimary,
                              border: "none",
                              fontSize: 12,
                            }}
                          >
                            {dataTop3[1].firstname &&
                              Array.from(
                                dataTop3[1].firstname,
                              )[0].toUpperCase()}
                          </Avatar>
                        </div>
                        <div
                          className="break-dots-first-line"
                          style={{
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            fontSize: 12,
                            fontWeight: 500,
                            color: ColorPrimary,
                            lineHeight: "19px",
                            marginBottom: 3,
                            wordBreak: "break-all",
                            textAlign: "center",
                          }}
                        >
                          {dataTop3[1].isyou !== undefined &&
                          dataTop3[1].isyou === 1 ? (
                            t("feature.feature_leaderboards.table.you")
                          ) : (
                            <>
                              {`${dataTop3[1].firstname} ${dataTop3[1].lastname}`}
                            </>
                          )}
                        </div>
                        <div
                          className="break-dots-first-line"
                          style={{
                            visibility:
                              dataTop3[1].role !== "" ? "visible" : "hidden",
                            fontSize: 10,
                            lineHeight: "11px",
                            color: colorTextDesc,
                            marginBottom: 3,
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            wordBreak: "break-all",
                          }}
                        >
                          {dataTop3[1].role !== ""
                            ? dataTop3[1].role
                            : "emtpty"}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            lineHeight: "19px",
                            fontWeight: 500,
                            marginBottom: "0px",
                            position: "relative",
                            zIndex: 3,
                          }}
                        >
                          {numberWithDot(dataTop3[1].totalgrade)}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                    <Meta
                      style={{
                        background: "unset",
                        position: "absolute",
                        width: "100%",
                        marginTop: "-7px",
                      }}
                      description={
                        <Image
                          className="image-medalion"
                          width={"100%"}
                          height={"100%"}
                          preview={false}
                          src={Medalion2Mobile}
                          fallback={Medalion2Mobile}
                        />
                      }
                    />
                  </Card>
                </div>

                <div
                  className="podium"
                  name="square-podium-1-leaderboards"
                  style={{
                    flex: "1 1 0",
                    maxWidth: "120px",
                    minWidth: "80px",
                    aspectRatio: "3 / 4",
                  }}
                >
                  <Card
                    bordered={false}
                    style={{
                      visibility:
                        dataTop3[0] !== undefined && dataTop3[0] !== null
                          ? "visible"
                          : "hidden",
                      width: "100%",
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      background: "#FFFFFF 0% 0% no-repeat padding-box",
                      borderTopRightRadius: 14,
                      borderTopLeftRadius: 14,
                      boxShadow: "none",
                      height: 125,
                      position: "relative",
                    }}
                    bodyStyle={{
                      width: "100%",
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      padding: 0,
                      borderTopRightRadius: 14,
                      borderTopLeftRadius: 14,
                      height: 125,
                    }}
                  >
                    {dataTop3[0] !== undefined && dataTop3[0] !== null ? (
                      <div
                        style={{
                          padding: "8px 8px 0 8px",
                          background: backgroundCard,
                          borderTopRightRadius: 14,
                          borderTopLeftRadius: 14,
                        }}
                      >
                        <div style={{ marginBottom: 4 }}>
                          <Avatar
                            size={54}
                            src={dataTop3[0].picture}
                            style={{
                              backgroundColor: ColorPrimary,
                              border: "none",
                              fontSize: 12,
                            }}
                          >
                            {dataTop3[0].firstname &&
                              Array.from(
                                dataTop3[0].firstname,
                              )[0].toUpperCase()}
                          </Avatar>
                        </div>
                        <div
                          className="break-dots-first-line"
                          style={{
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            fontSize: 12,
                            fontWeight: 500,
                            color: ColorPrimary,
                            lineHeight: "19px",
                            marginBottom: 3,
                            wordBreak: "break-all",
                            textAlign: "center",
                          }}
                        >
                          {dataTop3[0].isyou !== undefined &&
                          dataTop3[0].isyou === 1 ? (
                            t("feature.feature_leaderboards.table.you")
                          ) : (
                            <>
                              {`${dataTop3[0].firstname} ${dataTop3[0].lastname}`}
                            </>
                          )}
                        </div>
                        <div
                          className="break-dots-first-line"
                          style={{
                            visibility:
                              dataTop3[0].role !== "" ? "visible" : "hidden",
                            fontSize: 10,
                            lineHeight: "11px",
                            color: colorTextDesc,
                            marginBottom: 5,
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            wordBreak: "break-all",
                          }}
                        >
                          {dataTop3[0].role !== ""
                            ? dataTop3[0].role
                            : "emtpty"}
                        </div>
                        <div
                          style={{
                            fontSize: 14,
                            lineHeight: "19px",
                            fontWeight: 500,
                            marginBottom: "0px",
                            position: "relative",
                            zIndex: 3,
                          }}
                        >
                          {numberWithDot(dataTop3[0].totalgrade)}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                    <Meta
                      style={{
                        background: "unset",
                        position: "absolute",
                        width: "100%",
                        marginTop: "-7px",
                      }}
                      description={
                        <Image
                          className="image-medalion"
                          width={"100%"}
                          height={"100%"}
                          preview={false}
                          src={Medalion1Mobile}
                          fallback={Medalion1Mobile}
                        />
                      }
                    />
                  </Card>
                </div>

                <div
                  className="podium"
                  name="square-podium-3-leaderboards"
                  style={{
                    marginTop: "19px",
                    flex: "1 1 0",
                    maxWidth: "120px",
                    minWidth: "80px",
                    aspectRatio: "3 / 4",
                  }}
                >
                  <Card
                    bordered={false}
                    style={{
                      visibility:
                        dataTop3[2] !== undefined && dataTop3[2] !== null
                          ? "visible"
                          : "hidden",
                      // width: 110,
                      width: "100%",
                      height: 119,
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      background: "#FFFFFF 0% 0% no-repeat padding-box",
                      borderTopRightRadius: 14,
                      borderTopLeftRadius: 14,
                      boxShadow: "none",
                      position: "relative",
                    }}
                    bodyStyle={{
                      // width: 110,
                      width: "100%",
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      padding: 0,
                      borderTopRightRadius: 14,
                      borderTopLeftRadius: 14,
                      height: 119,
                    }}
                  >
                    {dataTop3[2] !== undefined && dataTop3[2] !== null ? (
                      <div
                        style={{
                          padding: "8px 8px 0 8px",
                          background: backgroundCard,
                          borderTopRightRadius: 14,
                          borderTopLeftRadius: 14,
                        }}
                      >
                        <div style={{ marginBottom: 4 }}>
                          <Avatar
                            size={46}
                            src={dataTop3[2].picture}
                            style={{
                              backgroundColor: ColorPrimary,
                              border: "none",
                              fontSize: 12,
                            }}
                          >
                            {dataTop3[2].firstname &&
                              Array.from(
                                dataTop3[2].firstname,
                              )[0].toUpperCase()}
                          </Avatar>
                        </div>
                        <div
                          className="break-dots-first-line"
                          style={{
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            fontSize: 12,
                            fontWeight: 500,
                            color: ColorPrimary,
                            lineHeight: "19px",
                            marginBottom: 3,
                            wordBreak: "break-all",
                            textAlign: "center",
                          }}
                        >
                          {dataTop3[2].isyou !== undefined &&
                          dataTop3[2].isyou === 1 ? (
                            t("feature.feature_leaderboards.table.you")
                          ) : (
                            <>
                              {`${dataTop3[2].firstname} ${dataTop3[2].lastname}`}
                            </>
                          )}
                        </div>
                        <div
                          className="break-dots-first-line"
                          style={{
                            visibility:
                              dataTop3[2].role !== "" ? "visible" : "hidden",
                            fontSize: 10,
                            lineHeight: "11px",
                            color: colorTextDesc,
                            marginBottom: 3,
                            textOverflow: "ellipsis",
                            overflow: "hidden",
                            wordBreak: "break-all",
                          }}
                        >
                          {dataTop3[2].role !== ""
                            ? dataTop3[2].role
                            : "emtpty"}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            lineHeight: "19px",
                            fontWeight: 500,
                            marginBottom: "0px",
                            position: "relative",
                            zIndex: 3,
                          }}
                        >
                          {numberWithDot(dataTop3[2].totalgrade)}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                    <Meta
                      style={{
                        background: "unset",
                        position: "absolute",
                        width: "100%",
                        marginTop: "-10px",
                      }}
                      description={
                        <Image
                          className="image-medalion"
                          width={"100%"}
                          height={"100%"}
                          preview={false}
                          src={Medalion3Mobile}
                          fallback={Medalion3Mobile}
                        />
                      }
                    />
                  </Card>
                </div>
              </div>
            </div>

            <LeaderboardRank data={concatenatedData} yourRank={yourRank} />
          </div>
        </Row>
      ) : (
        RenderLeaderboardNotAvailable
      )}
    </div>
  );

  return isMobileVersion || isScallingVersion ? (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "Roboto",
        },
      }}
    >
      {loadingAll || loadingLeader || loadingDpdProgram ? (
        <Loader />
      ) : (
        contentLeaderboardMobile
      )}
    </ConfigProvider>
  ) : (
    <div
      style={
        loadingAll
          ? styleEmpty
          : dataTop3 && dataTop3.length > 0
          ? styleNotEmpty
          : styleEmpty
      }
    >
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Roboto",
          },
        }}
      >
        <Row
          align={"top"}
          style={{
            lineHeight: "normal",
            padding: "36px 40px 25px 40px",
            borderBottomLeftRadius: 16,
            borderBottomRightRadius: 16,
            // alignItems:"baseline",
            height: 88,
            position: "sticky",
            top: 0,
            zIndex: 4,
          }}
          className="row-header-leaderboards"
        >
          <Col
            span={10}
            text-title="text-title-leaderboards"
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: textUserPhoto,
              textAlign: "left",
              alignItems: "center",
            }}
          >
            {t("feature.feature_leaderboards.header.leaderboards")}
          </Col>
          <Col
            span={14}
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            {loadingDpdProgram ? (
              <></>
            ) : optionJourney && optionJourney.length > 0 ? (
              <>
                <Select
                  defaultValue={defaultJourney}
                  className="dropdown-leaderboards"
                  dpd-name="dpd-program-leaderboards"
                  showSearch
                  size={"large"}
                  style={{
                    width: 400,
                    borderRadius: 8,
                  }}
                  popupClassName="dropdown-select-program-leaderboards"
                  dropdownStyle={{
                    fontSize: 14,
                    padding: "5px 0 5px 11px",
                  }}
                  onChange={handleChangeProgram}
                  options={opt}
                  filterOption={(input, option) => {
                    const inputan = input.toLowerCase();
                    const opt = option.label.props.children.toLowerCase();
                    if (opt.indexOf(inputan) > -1) return true;
                  }}
                />

                <Select
                  defaultValue="company"
                  className="dropdown-leaderboards"
                  dpd-name="dpd-organization-leaderboards"
                  value={jsonFilter.filtOrg}
                  size={"large"}
                  style={{
                    width: 240,
                    marginLeft: 20,
                    borderRadius: 8,
                  }}
                  popupClassName="dropdown-organization-level-leaderboards"
                  dropdownStyle={{
                    fontSize: 14,
                    padding: "5px 0 5px 11px",
                  }}
                  onChange={handleChangeOrg}
                  options={filterOrg}
                  onDropdownVisibleChange={(open) => setFilterOpen(!filterOpen)}
                  suffixIcon={
                    filterOpen ? (
                      <UpOutlined
                        style={{
                          color: backgroundCard,
                          fontSize: 14,
                          pointerEvents: "none",
                        }}
                      />
                    ) : (
                      <DownOutlined
                        style={{
                          color: backgroundCard,
                          fontSize: 14,
                          pointerEvents: "none",
                        }}
                      />
                    )
                  }
                />
              </>
            ) : (
              <></>
            )}
          </Col>
        </Row>
        {loadingAll ? (
          <Loader />
        ) : dataTop3 && dataTop3.length > 0 ? (
          <Row
            style={{ width: "100%", position: "relative", marginTop: "-12px" }}
          >
            <div
              className="header-podium"
              style={{ width: "100%", height: 146 }}
            ></div>
            <div
              className="leaderboards-wrapper"
              style={{
                width: "100%",
                marginTop: "-100px",
              }}
            >
              <div
                className="podium-wrapper"
                style={{
                  marginBottom: 32,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexDirection: "row",
                    justifyContent: "center",
                  }}
                >
                  <div className="podium" name="square-podium-2-leaderboards">
                    <Card
                      bordered={false}
                      style={{
                        visibility:
                          dataTop3[1] !== undefined && dataTop3[1] !== null
                            ? "visible"
                            : "hidden",
                        width: 280,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        background: "none",
                        borderTopRightRadius: 18,
                        borderTopLeftRadius: 18,
                        boxShadow: "none",
                      }}
                      bodyStyle={{
                        width: 280,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        padding: 0,
                        borderTopRightRadius: 18,
                        borderTopLeftRadius: 18,
                      }}
                    >
                      {dataTop3[1] !== undefined && dataTop3[1] !== null ? (
                        <div
                          style={{
                            padding: "24px 24px 0 24px",
                            background: backgroundCard,
                            borderTopRightRadius: 18,
                            borderTopLeftRadius: 18,
                          }}
                        >
                          <div style={{ marginBottom: 8 }}>
                            <Avatar
                              size={72}
                              src={dataTop3[1].picture}
                              style={{
                                backgroundColor: ColorPrimary,
                                border: "none",
                                fontSize: 32,
                              }}
                            >
                              {dataTop3[1].firstname &&
                                Array.from(
                                  dataTop3[1].firstname,
                                )[0].toUpperCase()}
                            </Avatar>
                          </div>
                          <div
                            className="break-dots-first-line"
                            style={{
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                              fontSize: 18,
                              fontWeight: 500,
                              color: ColorPrimary,
                              lineHeight: "normal",
                              marginBottom: 3,
                            }}
                          >
                            {dataTop3[1].isyou !== undefined &&
                            dataTop3[1].isyou === 1 ? (
                              t("feature.feature_leaderboards.table.you")
                            ) : (
                              <>
                                {dataTop3[1].firstname} {dataTop3[1].lastname}
                              </>
                            )}
                          </div>
                          <div
                            style={{
                              visibility:
                                dataTop3[1].role !== "" ? "visible" : "hidden",
                              fontSize: 14,
                              lineHeight: "normal",
                              color: colorTextDesc,
                              marginBottom: 5,
                            }}
                          >
                            {dataTop3[1].role !== ""
                              ? dataTop3[1].role
                              : "emtpty"}
                          </div>
                          <div
                            style={{
                              fontSize: 20,
                              fontWeight: 500,
                              marginBottom: "-15px",
                              position: "relative",
                              zIndex: 3,
                            }}
                          >
                            {numberWithDot(dataTop3[1].totalgrade)}
                          </div>
                        </div>
                      ) : (
                        <></>
                      )}
                      <Meta
                        style={{ background: "unset" }}
                        description={
                          <Image
                            className="image-medalion"
                            width={280}
                            preview={false}
                            src={Medalion2}
                            fallback={Medalion2}
                          />
                        }
                      />
                    </Card>
                  </div>

                  <div
                    className="podium"
                    name="square-podium-1-leaderboards"
                    style={{ margin: "0 24px" }}
                  >
                    <Card
                      bordered={false}
                      style={{
                        visibility:
                          dataTop3[0] !== undefined && dataTop3[0] !== null
                            ? "visible"
                            : "hidden",
                        width: 340,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        background: "none",
                        borderTopRightRadius: 18,
                        borderTopLeftRadius: 18,
                        boxShadow: "none",
                      }}
                      bodyStyle={{
                        width: 340,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        padding: 0,
                        borderTopRightRadius: 18,
                        borderTopLeftRadius: 18,
                      }}
                    >
                      {dataTop3[0] !== undefined && dataTop3[0] !== null ? (
                        <div
                          style={{
                            padding: "24px 24px 0 24px",
                            background: backgroundCard,
                            borderTopRightRadius: 18,
                            borderTopLeftRadius: 18,
                          }}
                        >
                          <div style={{ marginBottom: 8 }}>
                            <Avatar
                              size={80}
                              src={dataTop3[0].picture}
                              style={{
                                backgroundColor: ColorPrimary,
                                border: "none",
                                fontSize: 35,
                              }}
                            >
                              {dataTop3[0].firstname &&
                                Array.from(
                                  dataTop3[0].firstname,
                                )[0].toUpperCase()}
                            </Avatar>
                          </div>
                          <div
                            className="break-dots-first-line"
                            style={{
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                              fontSize: 22,
                              fontWeight: 500,
                              color: ColorPrimary,
                              lineHeight: "normal",
                              marginBottom: 3,
                            }}
                          >
                            {dataTop3[0].isyou !== undefined &&
                            dataTop3[0].isyou === 1 ? (
                              t("feature.feature_leaderboards.table.you")
                            ) : (
                              <>
                                {dataTop3[0].firstname} {dataTop3[0].lastname}
                              </>
                            )}
                          </div>
                          <div
                            style={{
                              visibility:
                                dataTop3[0].role !== "" ? "visible" : "hidden",
                              fontSize: 14,
                              lineHeight: "normal",
                              color: colorTextDesc,
                              marginBottom: 5,
                            }}
                          >
                            {dataTop3[0].role !== ""
                              ? dataTop3[0].role
                              : "emtpty"}
                          </div>
                          <div
                            style={{
                              fontSize: 24,
                              fontWeight: 500,
                              marginBottom: "-15px",
                              position: "relative",
                              zIndex: 3,
                            }}
                          >
                            {numberWithDot(dataTop3[0].totalgrade)}
                          </div>
                        </div>
                      ) : (
                        <></>
                      )}
                      <Meta
                        style={{ background: "unset" }}
                        description={
                          <Image
                            className="image-medalion"
                            width={340}
                            preview={false}
                            src={Medalion1}
                            fallback={Medalion1}
                          />
                        }
                      />
                    </Card>
                  </div>
                  <div className="podium" name="square-podium-3-leaderboards">
                    <Card
                      bordered={false}
                      style={{
                        visibility:
                          dataTop3[2] !== undefined && dataTop3[2] !== null
                            ? "visible"
                            : "hidden",
                        width: 280,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        background: "none",
                        borderTopRightRadius: 18,
                        borderTopLeftRadius: 18,
                        boxShadow: "none",
                      }}
                      bodyStyle={{
                        width: 280,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        padding: 0,
                        borderTopRightRadius: 18,
                        borderTopLeftRadius: 18,
                      }}
                    >
                      {dataTop3[2] !== undefined && dataTop3[2] !== null ? (
                        <div
                          style={{
                            padding: "24px 24px 0 24px",
                            background: backgroundCard,
                            borderTopRightRadius: 18,
                            borderTopLeftRadius: 18,
                          }}
                        >
                          <div style={{ marginBottom: 8 }}>
                            <Avatar
                              size={72}
                              src={dataTop3[2].picture}
                              style={{
                                backgroundColor: ColorPrimary,
                                border: "none",
                                fontSize: 32,
                              }}
                            >
                              {dataTop3[2].firstname &&
                                Array.from(
                                  dataTop3[2].firstname,
                                )[0].toUpperCase()}
                            </Avatar>
                          </div>
                          <div
                            className="break-dots-first-line"
                            style={{
                              textOverflow: "ellipsis",
                              overflow: "hidden",
                              fontSize: 18,
                              fontWeight: 500,
                              color: ColorPrimary,
                              lineHeight: "19px",
                              marginBottom: 3,
                            }}
                          >
                            {dataTop3[2].isyou !== undefined &&
                            dataTop3[2].isyou === 1 ? (
                              t("feature.feature_leaderboards.table.you")
                            ) : (
                              <>
                                {dataTop3[2].firstname} {dataTop3[2].lastname}
                              </>
                            )}
                          </div>
                          <div
                            style={{
                              visibility:
                                dataTop3[2].role !== "" ? "visible" : "hidden",
                              fontSize: 14,
                              lineHeight: "normal",
                              color: colorTextDesc,
                              marginBottom: 5,
                            }}
                          >
                            {dataTop3[2].role !== ""
                              ? dataTop3[2].role
                              : "emtpty"}
                          </div>
                          <div
                            style={{
                              fontSize: 20,
                              fontWeight: 500,
                              marginBottom: "-15px",
                              position: "relative",
                              zIndex: 3,
                            }}
                          >
                            {numberWithDot(dataTop3[2].totalgrade)}
                          </div>
                        </div>
                      ) : (
                        <></>
                      )}
                      <Meta
                        style={{ background: "unset" }}
                        description={
                          <Image
                            className="image-medalion"
                            width={280}
                            preview={false}
                            src={Medalion3}
                            fallback={Medalion3}
                          />
                        }
                      />
                    </Card>
                  </div>
                </div>
              </div>
              {dataColumnLeft.length <= 0 ? (
                <></>
              ) : (
                <div
                  className="table-rank-wrapper"
                  style={{ marginBottom: 40 }}
                >
                  <div
                    className="column-rank-flex"
                    style={{
                      display: dataColumnRight.length > 0 ? "flex" : "block",
                    }}
                  >
                    <div
                      style={{
                        width: dataColumnRight.length > 0 ? "50%" : "unset",
                        marginLeft: 40,
                        marginRight: dataColumnRight.length > 0 ? 12 : 40,
                        background: backgroundCard,
                        borderRadius: 16,
                        boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <Row
                        style={{
                          background: columnTitleLeaderboards,
                          color: colorTextTitle,
                          lineHeight: "normal",
                          padding: "18px 24px",
                          fontSize: 16,
                          fontWeight: 500,
                          borderTopLeftRadius: 16,
                          borderTopRightRadius: 16,
                        }}
                      >
                        <Col
                          span={dataColumnRight.length > 0 ? 2 : 1}
                          style={{ textAlign: "left", fontSize: 16 }}
                        >
                          {t("feature.feature_leaderboards.table.rank")}
                        </Col>
                        <Col
                          span={dataColumnRight.length > 0 ? 19 : 20}
                          style={{
                            paddingLeft: 10,
                            textAlign: "left",
                            fontSize: 16,
                          }}
                        >
                          {t("feature.feature_leaderboards.table.name")}
                        </Col>
                        <Col
                          span={3}
                          style={{ textAlign: "right", fontSize: 16 }}
                        >
                          {t("feature.feature_leaderboards.table.score")}
                        </Col>
                      </Row>
                      <div
                        className="row-rank-leaderboards-wrapper"
                        style={{ padding: 0 }}
                      >
                        {dataColumnLeft && dataColumnLeft.length > 0 ? (
                          dataColumnLeft.map((item, index) => (
                            <Row
                              key={index}
                              data-id={index}
                              className={`row-rank-leaderboards ${
                                item.isyou !== undefined && item.isyou === 1
                                  ? "you-highlight"
                                  : ""
                              }`}
                              style={{
                                lineHeight: "normal",
                                padding:
                                  item.isyou !== undefined && item.isyou === 1
                                    ? "16px 24px 16px 34px"
                                    : "16px 0 16px 10px",
                                display: "flex",
                                alignItems: "center",
                                marginLeft:
                                  item.isyou !== undefined && item.isyou === 1
                                    ? 0
                                    : 24,
                                marginRight:
                                  item.isyou !== undefined && item.isyou === 1
                                    ? 0
                                    : 24,
                              }}
                            >
                              <Col
                                span={dataColumnRight.length > 0 ? 2 : 1}
                                style={{
                                  textAlign: "left",
                                  fontSize: 20,
                                  fontWeight: 500,
                                  color: colorTextTitle,
                                }}
                              >
                                {item.isyou !== undefined && item.isyou === 1
                                  ? yourRank
                                  : parseInt(item.rank)}
                              </Col>
                              <Col span={dataColumnRight.length > 0 ? 19 : 20}>
                                <div
                                  style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    alignItems: "center",
                                    justifyContent: "flex-start",
                                  }}
                                >
                                  <div style={{ marginRight: 12 }}>
                                    <Avatar
                                      size={48}
                                      src={item.picture}
                                      style={{
                                        backgroundColor: ColorPrimary,
                                        border: "none",
                                      }}
                                    >
                                      {item.firstname &&
                                        Array.from(
                                          item.firstname,
                                        )[0].toUpperCase()}
                                    </Avatar>
                                  </div>
                                  <div style={{ textAlign: "left" }}>
                                    <div
                                      className="break-dots-first-line"
                                      style={{
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        color: colorTextTitle,
                                        fontSize: 18,
                                        fontWeight: 500,
                                      }}
                                    >
                                      {item.isyou !== undefined &&
                                      item.isyou === 1 ? (
                                        t(
                                          "feature.feature_leaderboards.table.you",
                                        )
                                      ) : (
                                        <>
                                          {item.firstname} {item.lastname}
                                        </>
                                      )}
                                    </div>
                                    <div
                                      style={{
                                        fontSize: 14,
                                        color: colorTextDesc,
                                      }}
                                    >
                                      {item.role}
                                    </div>
                                  </div>
                                </div>
                              </Col>
                              <Col
                                span={3}
                                style={{
                                  textAlign: "right",
                                  fontSize: 20,
                                  fontWeight: 500,
                                  color: colorTextTitle,
                                }}
                              >
                                {numberWithDot(parseInt(item.totalgrade))}
                              </Col>
                            </Row>
                          ))
                        ) : (
                          <></>
                        )}
                      </div>
                    </div>
                    {dataColumnRight.length > 0 ? (
                      <div
                        style={{
                          width: "50%",
                          marginRight: 40,
                          marginLeft: 12,
                          background: backgroundCard,
                          borderRadius: 16,
                          boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
                        }}
                      >
                        <Row
                          style={{
                            background: columnTitleLeaderboards,
                            color: colorTextTitle,
                            lineHeight: "normal",
                            padding: "18px 24px",
                            fontSize: 16,
                            fontWeight: 500,
                            borderTopLeftRadius: 16,
                            borderTopRightRadius: 16,
                          }}
                        >
                          <Col
                            span={2}
                            style={{ textAlign: "left", fontSize: 16 }}
                          >
                            {t("feature.feature_leaderboards.table.rank")}
                          </Col>
                          <Col
                            span={19}
                            style={{
                              paddingLeft: 10,
                              textAlign: "left",
                              fontSize: 16,
                            }}
                          >
                            {t("feature.feature_leaderboards.table.name")}
                          </Col>
                          <Col
                            span={3}
                            style={{ textAlign: "right", fontSize: 16 }}
                          >
                            {t("feature.feature_leaderboards.table.score")}
                          </Col>
                        </Row>
                        <div
                          className="row-rank-leaderboards-wrapper"
                          style={{ padding: 0 }}
                        >
                          {dataColumnRight && dataColumnRight.length > 0 ? (
                            dataColumnRight.map((item, index) => (
                              <Row
                                key={index}
                                data-id={index}
                                className={`row-rank-leaderboards ${
                                  item.isyou !== undefined && item.isyou === 1
                                    ? "you-highlight"
                                    : ""
                                }`}
                                style={{
                                  lineHeight: "normal",
                                  padding:
                                    item.isyou !== undefined && item.isyou === 1
                                      ? "16px 24px 16px 34px"
                                      : "16px 0 16px 10px",
                                  display: "flex",
                                  alignItems: "center",
                                  marginLeft:
                                    item.isyou !== undefined && item.isyou === 1
                                      ? 0
                                      : 24,
                                  marginRight:
                                    item.isyou !== undefined && item.isyou === 1
                                      ? 0
                                      : 24,
                                }}
                              >
                                <Col
                                  span={2}
                                  style={{
                                    textAlign: "left",
                                    fontSize: 20,
                                    fontWeight: 500,
                                    color: colorTextTitle,
                                  }}
                                >
                                  {item.isyou !== undefined && item.isyou === 1
                                    ? yourRank
                                    : parseInt(item.rank)}
                                </Col>
                                <Col span={19}>
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "row",
                                      alignItems: "center",
                                      justifyContent: "flex-start",
                                    }}
                                  >
                                    <div style={{ marginRight: 12 }}>
                                      <Avatar
                                        size={48}
                                        src={item.picture}
                                        style={{
                                          backgroundColor: ColorPrimary,
                                          border: "none",
                                        }}
                                      >
                                        {item.firstname &&
                                          Array.from(
                                            item.firstname,
                                          )[0].toUpperCase()}
                                      </Avatar>
                                    </div>
                                    <div style={{ textAlign: "left" }}>
                                      <div
                                        className="break-dots-first-line"
                                        style={{
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                          color: colorTextTitle,
                                          fontSize: 18,
                                          fontWeight: 500,
                                        }}
                                      >
                                        {item.isyou !== undefined &&
                                        item.isyou === 1 ? (
                                          t(
                                            "feature.feature_leaderboards.table.you",
                                          )
                                        ) : (
                                          <>
                                            {item.firstname} {item.lastname}
                                          </>
                                        )}
                                      </div>
                                      <div
                                        style={{
                                          fontSize: 14,
                                          color: colorTextDesc,
                                        }}
                                      >
                                        {item.role}
                                      </div>
                                    </div>
                                  </div>
                                </Col>
                                <Col
                                  span={3}
                                  style={{
                                    textAlign: "right",
                                    fontSize: 20,
                                    fontWeight: 500,
                                    color: colorTextTitle,
                                  }}
                                >
                                  {numberWithDot(parseInt(item.totalgrade))}
                                </Col>
                              </Row>
                            ))
                          ) : (
                            <></>
                          )}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Row>
        ) : optionJourney && optionJourney.length > 0 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <div style={{ marginBottom: 24 }}>
              <img
                src={EmptyLeaderboards}
                style={{ width: 160, height: 135 }}
                alt="Empty State Leaderboards"
              />
            </div>
            <div
              style={{
                lineHeight: "normal",
                fontSize: 14,
                fontWeight: 500,
                color: colorTextDesc,
              }}
            >
              {t(
                "feature.feature_leaderboards.empty_state.leaderboard_not_available",
              )}
            </div>
          </div>
        ) : loadingLeader ? (
          <Loader />
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <div style={{ marginBottom: 24 }}>
              <img
                src={EmptyLeaderboards}
                style={{ width: 160, height: 135 }}
                alt="Empty State Leaderboards"
              />
            </div>
            <div
              style={{
                lineHeight: "normal",
                fontSize: 14,
                fontWeight: 500,
                color: colorTextDesc,
              }}
            >
              {t(
                "feature.feature_leaderboards.empty_state.leaderboard_not_available",
              )}
            </div>
          </div>
        )}
      </ConfigProvider>
    </div>
  );
};

export default Leaderboards;
