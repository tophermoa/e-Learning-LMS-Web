import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  ConfigProvider,
  Row,
  Col,
  Image,
  Card,
  Layout,
  List,
  Button,
  Skeleton,
  Modal,
  Typography,
} from "antd";
import { DownOutlined, CloseOutlined, CheckOutlined } from "@ant-design/icons";
import {
  ColorPrimary,
  backgroundCard,
  whiteColor,
  colorTextTitleMobile,
  backgroundHeaderContentHelpTopics,
} from "../../../../config/constant/color/index";
import ic_email_helpcenter from "../../../../assets/images/svgs/ic_email_helptopics.svg";
import { useOutletContext } from "react-router-dom";
import {
  contactEmail,
  subjectEmail,
  bodyEmail,
} from "../../../../config/constant/customer_support/index";
import { getAppName } from "../../../../utils";
const { Text } = Typography;
import Banner from "../../../../assets/images/png/help/img_banner_help.png";
import BannerMobile from "../../../../assets/images/png/help/img_banner_help_mobile.svg";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";
import useActions from "./hooks/useActions";
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";
// import baseUrl from "../../../../config/config";

const { Sider, Content } = Layout;

const SelectTopicsModal = ({
  visible,
  onClose,
  onSelect,
  isMobileVersion,
  isScallingVersion,
  options,
  selectedMenu,
  t,
}) => {
  const handleSelect = (item) => {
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
        {t("feature.feature_help.side_dpd.select_topic")}
      </h3>
      <List
        dataSource={options}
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
              type={item === selectedMenu ? "success" : undefined}
              style={{ maxWidth: "90%" }}
            >
              {item}
            </Text>
            {item === selectedMenu && (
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

const Help = () => {
  const { t, i18n } = useTranslation();
  const [
    loading,
    userData,
    totalJourney,
    totalJourneyCompleted,
    allJourneyData,
    listJourney,
    listCourse,
    mainState,
  ] = useOutletContext();

  const navigate = useNavigate();
  const screens = useBreakpoint();
  const contentRef = React.useRef();

  const isMobileVersion = screens.xs;
  const isScallingVersion =
    (window.innerWidth <= 991 && window.innerWidth >= 768) ||
    window.innerWidth === 581;

  const { loadingProfile, detailUser } = useActions(
    userData,
    loading,
    isMobileVersion,
  );

  const [modalHelpTopics, setModalHelpTopics] = useState(false);
  const [selectedTopics, setSelectedTopics] = useState("");

  const menuOptionTopicsMobile = [
    `${t("feature.feature_help.side_dpd.frequently_asked_questions")}`,
    "Login",
    `${t("feature.feature_help.side_dpd.profile")}`,
    `${t("feature.feature_help.side_dpd.my_learning_journey")}`,
    `${t("feature.feature_help.side_dpd.learning_activity")}`,
    `${t("feature.feature_help.side_dpd.learning_point")}`,
    `${
      t("feature.feature_help.side_dpd.spv_reviewer") +
      " & " +
      t("feature.feature_help.side_dpd.reviewer_b")
    }`,
    `${t("feature.feature_help.side_dpd.account_data_security")}`,
    `${t("feature.feature_help.side_dpd.others")}`,
    `${t("feature.feature_help.side_dpd.terms_of_service")}`,
    `${t("feature.feature_help.side_dpd.privacy_policy")}`,
  ];

  if (location.pathname == "/help") {
    return <Navigate to="/help/faq" />;
  }

  const emailTo = () => {
    const body = bodyEmail;
    const replaceName = body.replace("___", userData.userName);
    const replaceUsername = replaceName.replace("***", detailUser.username);
    const bodyEmailCombine = replaceUsername.replace("###", getAppName());

    const replaceSubject = subjectEmail.replace("###", getAppName());

    window.open(
      `mailto: ${contactEmail}?subject=${replaceSubject}&body=${bodyEmailCombine}`,
    );
  };

  const highlightElement = (id) => {
    document
      .querySelectorAll(".item-list-help")
      .forEach((e) => e.classList.remove("title-active"));

    let numTitle = -1;
    itemList.map((item, index) => {
      if (item.name == id) {
        numTitle = index;
      }
    });

    if (numTitle > -1) {
      const idHighlightItemList = document.querySelectorAll(
        ".list-help-topics .item-list-help",
      );
      idHighlightItemList.length > 0
        ? idHighlightItemList[numTitle].classList.add("title-active")
        : idHighlightItemList.forEach((e) =>
            e.classList.remove("title-active"),
          );
    }
  };

  const getMenuHighlight = () => {
    const url = window.location.pathname;
    const arrId = url.split("/");
    const idMenuHelp = arrId.indexOf("help");

    if (idMenuHelp !== -1) {
      highlightElement(arrId[idMenuHelp + 1]);
    }
  };

  useEffect(() => {
    if (location.pathname !== "/help") getMenuHighlight();
  }, []);

  const itemList = [
    {
      element: (
        <Link
          to={"/help/faq"}
          className="item-list-help"
          id="btn-list-faq-help-center"
        >
          {t("feature.feature_help.side_dpd.frequently_asked_questions")}
        </Link>
      ),
      name: "faq",
    },
    {
      element: (
        <Link
          to={"/help/login"}
          className="item-list-help"
          id="btn-list-login-help-center"
        >
          {i18n.language === "en" ? (
            "Login"
          ) : (
            <>
              <i>Login</i>
            </>
          )}
        </Link>
      ),
      name: "login",
    },
    {
      element: (
        <Link
          to={"/help/profile"}
          className="item-list-help"
          id="btn-list-profile-help-center"
        >
          {t("feature.feature_help.side_dpd.profile")}
        </Link>
      ),
      name: "profile",
    },
    {
      element: (
        <Link
          to={"/help/mylearningjourney"}
          className="item-list-help"
          id="btn-list-my-learning-journey-help-center"
        >
          {t("feature.feature_help.side_dpd.my_learning_journey")}
        </Link>
      ),
      name: "mylearningjourney",
    },
    {
      element: (
        <Link
          to={"/help/learningactivity"}
          className="item-list-help"
          id="btn-list-learning-activity-help-center"
        >
          {t("feature.feature_help.side_dpd.learning_activity")}
        </Link>
      ),
      name: "learningactivity",
    },
    {
      element: (
        <Link
          to={"/help/learningpoint"}
          className="item-list-help"
          id="btn-list-learning-point-help-center"
        >
          {t("feature.feature_help.side_dpd.learning_point")}
        </Link>
      ),
      name: "learningpoint",
    },
    {
      element: (
        <Link
          to={"/help/supervisorreviewer"}
          className="item-list-help"
          id="btn-list-monitoring-review-help-center"
        >
          {t("feature.feature_help.side_dpd.spv_reviewer")} &{" "}
          {t("feature.feature_help.side_dpd.reviewer_b")}
        </Link>
      ),
      name: "supervisorreviewer",
    },
    {
      element: (
        <Link
          to={"/help/datasecurity"}
          className="item-list-help"
          id="btn-list-account-data-security-help-center"
        >
          {t("feature.feature_help.side_dpd.account_data_security")}
        </Link>
      ),
      name: "datasecurity",
    },
    {
      element: (
        <Link
          to={"/help/others"}
          className="item-list-help"
          id="btn-list-others-help-center"
        >
          {t("feature.feature_help.side_dpd.others")}
        </Link>
      ),
      name: "others",
    },
    {
      element: (
        <Link
          to={"/help/termofservice"}
          className="item-list-help"
          id="btn-list-term-of-service-help-center"
        >
          {t("feature.feature_help.side_dpd.terms_of_service")}
        </Link>
      ),
      name: "termofservice",
    },
    {
      element: (
        <Link
          to={"/help/privacypolicy"}
          className="item-list-help"
          id="btn-list-privacy-policy-help-center"
        >
          {t("feature.feature_help.side_dpd.privacy_policy")}
        </Link>
      ),
      name: "privacypolicy",
    },
    {
      element: (
        <div style={styles.lastElementWrapper}>
          <Row>
            <div style={styles.needMoreHelp}>
              {t("feature.feature_help.side_dpd.contact_more_help")}
            </div>
            <a
              onClick={() => {
                loadingProfile ? "" : emailTo();
              }}
              style={styles.buttonEmail}
              id="btn-link-contact-help-center"
            >
              <span style={{ marginRight: "6px" }}>
                <Image src={ic_email_helpcenter} preview={false} />
              </span>
              {loadingProfile ? <Skeleton.Input /> : contactEmail}
            </a>
          </Row>
        </div>
      ),
      name: "email",
    },
  ];

  const handleRedirectSelectedMenu = (selected) => {
    let newPathname = "";
    switch (selected) {
      case `${t("feature.feature_help.side_dpd.frequently_asked_questions")}`:
        newPathname = "faq";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.frequently_asked_questions")}`,
        );
        break;
      case "Login":
        newPathname = "login";
        setSelectedTopics("Login");
        break;
      case `${t("feature.feature_help.side_dpd.profile")}`:
        newPathname = "profile";
        setSelectedTopics(`${t("feature.feature_help.side_dpd.profile")}`);
        break;
      case `${t("feature.feature_help.side_dpd.my_learning_journey")}`:
        newPathname = "mylearningjourney";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.my_learning_journey")}`,
        );
        break;
      case `${t("feature.feature_help.side_dpd.learning_activity")}`:
        newPathname = "learningactivity";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.learning_activity")}`,
        );
        break;
      case `${t("feature.feature_help.side_dpd.learning_point")}`:
        newPathname = "learningpoint";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.learning_point")}`,
        );
        break;
      case `${
        t("feature.feature_help.side_dpd.spv_reviewer") +
        " & " +
        t("feature.feature_help.side_dpd.reviewer_b")
      }`:
        newPathname = "supervisorreviewer";
        setSelectedTopics(
          `${
            t("feature.feature_help.side_dpd.spv_reviewer") +
            " & " +
            t("feature.feature_help.side_dpd.reviewer_b")
          }`,
        );
        break;
      case `${t("feature.feature_help.side_dpd.account_data_security")}`:
        newPathname = "datasecurity";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.account_data_security")}`,
        );
        break;
      case `${t("feature.feature_help.side_dpd.others")}`:
        newPathname = "others";
        setSelectedTopics(`${t("feature.feature_help.side_dpd.others")}`);
        break;
      case `${t("feature.feature_help.side_dpd.terms_of_service")}`:
        newPathname = "termofservice";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.terms_of_service")}`,
        );
        break;
      case `${t("feature.feature_help.side_dpd.privacy_policy")}`:
        newPathname = "privacypolicy";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.privacy_policy")}`,
        );
        break;
      default:
        newPathname = "faq";
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.frequently_asked_questions")}`,
        );
        break;
    }
    const url = window.location.pathname;
    const arrId = url.split("/");
    const idMenuHelp = arrId.indexOf("help");
    const idMenuHelpSelected = arrId.indexOf(newPathname);
    if (idMenuHelp !== -1 && idMenuHelpSelected === -1) {
      const newUrl = `${arrId
        .slice(0, idMenuHelp + 1)
        .join("/")}/${newPathname}`;
      navigate(newUrl, {
        replace: true,
        state: {
          data: {
            loadingProfile,
            detailUser,
            userData,
          },
        },
      });
      // window.location.replace(newUrl, "_self");
    }
  };

  useEffect(() => {
    // if (isMobileVersion || isScallingVersion) {
    const pathSegments = window.location.pathname.split("/");
    const lastSegment = pathSegments.filter(Boolean).pop();
    switch (lastSegment) {
      case "faq":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.frequently_asked_questions")}`,
        );
        break;
      case "login":
        setSelectedTopics("Login");
        break;
      case "profile":
        setSelectedTopics(`${t("feature.feature_help.side_dpd.profile")}`);
        break;
      case "mylearningjourney":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.my_learning_journey")}`,
        );
        break;
      case "learningactivity":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.learning_activity")}`,
        );
        break;
      case "learningpoint":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.learning_point")}`,
        );
        break;
      case "supervisorreviewer":
        setSelectedTopics(
          `${
            t("feature.feature_help.side_dpd.spv_reviewer") +
            " & " +
            t("feature.feature_help.side_dpd.reviewer_b")
          }`,
        );
        break;
      case "datasecurity":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.account_data_security")}`,
        );
        break;
      case "others":
        setSelectedTopics(`${t("feature.feature_help.side_dpd.others")}`);
        break;
      case "termofservice":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.terms_of_service")}`,
        );
        break;
      case "privacypolicy":
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.privacy_policy")}`,
        );
        break;
      default:
        setSelectedTopics(
          `${t("feature.feature_help.side_dpd.frequently_asked_questions")}`,
        );
        break;
    }
    // }
  }, []);

  const renderMenuMobile = (
    <div
      style={{
        borderRadius: "0px 0px 16px 16px",
        height: "118px",
        padding: "20px 18px 0 18px",
        width: "100%",
        position: "sticky",
        top: "0px",
        zIndex: 4,
        lineHeight: "normal",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: isMobileVersion || isScallingVersion ? "100%" : "unset",
        }}
      >
        <img
          alt={`Banner_default`}
          style={{
            width: "100%",
            height: "118px",
            objectFit: "cover",
            objectPosition: "left",
            gridRowStart: 1,
            gridColumnStart: 1,
            borderRadius: "0 0 16px 16px",
          }}
          src={isMobileVersion || isScallingVersion ? BannerMobile : Banner}
        />
      </div>

      <Row
        direction="vertical"
        style={{
          gap: "12px",
          flexDirection: "column",
          alignContent: "start",
          alignItems: "normal",
        }}
      >
        <Col>
          <div
            text-title="text-title-banner-faq-help-center"
            style={{
              color: "#FFFF",
              fontWeight: "500",
              fontSize: "18px",
              lineHeight: "21px",
              textAlign: "left",
            }}
          >
            {t("feature.feature_help.main_header.assistance_prompt")}
          </div>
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
            onClick={() => setModalHelpTopics(true)}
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
              }}
            >
              {selectedTopics}
            </span>
            <DownOutlined
              style={{
                color: backgroundCard,
                fontSize: 14,
              }}
            />
          </div>
          <SelectTopicsModal
            visible={modalHelpTopics}
            onClose={() => setModalHelpTopics(false)}
            onSelect={(v) => {
              handleRedirectSelectedMenu(v);
            }}
            isMobileVersion={isMobileVersion}
            options={menuOptionTopicsMobile}
            isScallingVersion={isScallingVersion}
            selectedMenu={selectedTopics}
            t={t}
          />
        </Col>
      </Row>
    </div>
  );

  useEffect(() => {
    if ((isMobileVersion || isScallingVersion) && contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [selectedTopics]);

  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "Roboto",
        },
      }}
    >
      <Layout style={styles.layoutStyle}>
        <Layout hasSider>
          {!(isMobileVersion || isScallingVersion) && (
            <Sider width={390} style={styles.siderStyle}>
              <div className="w-100 h-100" style={styles.wrapperStyle}>
                <div className="w-100" style={styles.paddingHelpTopic}>
                  <span
                    style={styles.textHelpTopic}
                    text-title="text-title-help-topics-help-center"
                  >
                    {t("feature.feature_help.side_dpd.help_topics")}
                  </span>
                </div>
                <div className="w-100 h-100" style={styles.listWrapper}>
                  <List
                    className="list-help-topics"
                    bordered={false}
                    dataSource={itemList}
                    renderItem={(item) => (
                      <List.Item
                        onClick={getMenuHighlight}
                        style={styles.listItemStyle}
                      >
                        {item.element}
                      </List.Item>
                    )}
                  />
                </div>
              </div>
            </Sider>
          )}
          <Content
            className="mh-100"
            style={styles.contentStyle}
            ref={contentRef}
          >
            {(isMobileVersion || isScallingVersion) && renderMenuMobile}
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default Help;
