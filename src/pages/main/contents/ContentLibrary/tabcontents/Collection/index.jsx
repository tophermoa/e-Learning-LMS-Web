import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  ConfigProvider,
  Row,
  Flex,
  Tooltip,
  Image,
  Card,
  Space,
  Button,
  message,
} from "antd";
import { Loader } from "../../../../../../components/Loader";
import ModalConfirm from "../../../../../../components/ModalConfirm";

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";
import i_delete_collection from "../../../../../../assets/images/svgs/ic_delete_collection_content_library.svg";
import img_emptystate_collection from "../../../../../../assets/images/svgs/img_emptystate_collection.svg";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";
import { backgroundCard } from "../../../../../../config/constant/color/index";

import useActions from "./hooks/useActions";

const Collection = ({
  setFilter,
  setDataFilterAllLength,
  flagChangeTab,
  filter,
  mainState,
  isMobileVersion,
}) => {
  const { t, i18n } = useTranslation();
  const [modalRemove, setModalRemove] = useState(false);
  const [currDataDelete, setCurrDataDelete] = useState();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    loadingCollection,
    collectionData,
    deleteCollection,
    loadingDelete,
    setLoadingDelete,
    statusDelete,
    availableAllCollectionLength,
  } = useActions(setDataFilterAllLength, flagChangeTab, filter);

  const checkType = (type, element, data) => {
    if (type === "journey") {
      if (element === "image") return data.thumbnail;
      if (element === "type")
        return t("feature.feature_cl.main_collection_card.program_cap");
      if (element === "title") return data.name;
      if (element === "description")
        return data.description !== null && data.description !== ""
          ? data.description
          : "-";
    }
    if (type === "course") {
      if (element === "image") return data.thumbnail;
      if (element === "type")
        return t("feature.feature_cl.main_collection_card.course_cap");
      if (element === "title") return data.name;
      if (element === "description")
        return data.description !== null && data.description !== ""
          ? data.description
          : "-";
    }
    if (type === "module") {
      if (element === "image") return data.thumbnail; // parameter image modul belum ada
      if (element === "type")
        return t("feature.feature_cl.main_collection_card.module_cap");
      if (element === "title") return data.fullname;
      if (element === "description")
        return data.description !== null && data.description !== ""
          ? data.description
          : "-";
    }
  };

  const removeCollection = (item) => {
    setCurrDataDelete(item);

    setModalRemove(true);
  };

  const handleRemove = () => {
    deleteCollection(currDataDelete.id, currDataDelete.type);

    setModalRemove(false);

    // delete element DOM
    const elem = document.querySelectorAll(
      '[ref-note-collection="' +
        currDataDelete.id +
        "_" +
        currDataDelete.type +
        '"]',
    )[0];
    elem.remove();
  };

  useEffect(() => {
    const totalCard = document.querySelectorAll(
      ".row-tab-collection .ant-card",
    ).length;
    if (totalCard <= 0) {
      setTimeout(() => {
        if (availableAllCollectionLength === 0) {
          setDataFilterAllLength(0);
          setFilter("allcl");
          document.querySelector(".wrapper-collection").innerHTML =
            '<span class="empty-state">' +
            t(
              "feature.feature_cl.empty_state_collection.you_have_no_collection",
            ) +
            "</span>";
        } else {
          if (filter !== "allcl") {
            switch (filter) {
              case "programcl":
                document.querySelector(".wrapper-collection").innerHTML =
                  '<span class="empty-state">' +
                  t(
                    "feature.feature_cl.empty_state_filt_program.no_programs_found",
                  ) +
                  "</span>";
                break;
              case "coursecl":
                document.querySelector(".wrapper-collection").innerHTML =
                  '<span class="empty-state">' +
                  t(
                    "feature.feature_cl.empty_state_filt_courses.no_courses_found",
                  ) +
                  "</span>";
                break;
              case "modulecl":
                document.querySelector(".wrapper-collection").innerHTML =
                  '<span class="empty-state">' +
                  t(
                    "feature.feature_cl.empty_state_filt_module.no_modules_found",
                  ) +
                  "</span>";
                break;
              default:
                document.querySelector(".wrapper-collection").innerHTML =
                  '<span class="empty-state">' +
                  t(
                    "feature.feature_cl.empty_state_collection.you_have_no_collection",
                  ) +
                  "</span>";
            }
          }
        }
      }, 300);
    }
  }, [availableAllCollectionLength]);

  const typeRoute = (
    type,
    academyId,
    journeyId,
    courseId = null,
    moduleId = null,
  ) => {
    if (type === "journey")
      return `/content-library/academy/${academyId}/journey/${journeyId}`;
    if (type === "course")
      return `/content-library/academy/${academyId}/journey/${journeyId}/course/${courseId}`;
    if (type === "module")
      return `/content-library/academy/${academyId}/journey/${journeyId}/course/${courseId}/module/${moduleId}`;
  };

  const emptyState = () => {
    let text;
    let message;
    let emptyOnly;
    if (filter === "allcl") {
      text = t(
        "feature.feature_cl.empty_state_collection.you_have_no_collection",
      );
      message = t(
        "feature.feature_cl.empty_state_collection.you_have_no_collection_message",
      );
      emptyOnly = t(
        "feature.feature_cl.empty_state_collection.you_have_no_collection_only",
      );
    }
    if (filter === "programcl") {
      text = t("feature.feature_cl.empty_state_filt_program.no_programs_found");
      message = t(
        "feature.feature_cl.empty_state_filt_program.no_programs_found_message",
      );
      emptyOnly = t(
        "feature.feature_cl.empty_state_filt_program.no_programs_found_only",
      );
    }
    if (filter === "coursecl") {
      text = t("feature.feature_cl.empty_state_filt_courses.no_courses_found");
      message = t(
        "feature.feature_cl.empty_state_filt_courses.no_courses_found_message",
      );
      emptyOnly = t(
        "feature.feature_cl.empty_state_filt_courses.no_courses_found_only",
      );
    }
    if (filter === "modulecl") {
      text = t("feature.feature_cl.empty_state_filt_module.no_modules_found");
      message = t(
        "feature.feature_cl.empty_state_filt_module.no_modules_found_message",
      );
      emptyOnly = t(
        "feature.feature_cl.empty_state_filt_module.no_modules_found_only",
      );
    }

    if (isMobileVersion) {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            transform: "translate(-50%, -50%)",
            position: "fixed",
            top: "50%",
            left: "50%",
            flexDirection: "column",
            gap: "12px",
            width: "80%",
          }}
        >
          <Image
            preview={false}
            width={100}
            src={img_emptystate_collection}
            alt="no content available yet"
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: "19px",
            }}
          >
            <span style={styles.noContentMobile}>{emptyOnly}</span>
            <span style={styles.noContentMobile}>{message}</span>
          </div>
        </div>
      );
    } else {
      return <span className="empty-state">{text}</span>;
    }
  };

  useEffect(() => {
    if (loadingDelete === false) {
      const type =
        currDataDelete.type === "module"
          ? t("feature.feature_cl.collection_action.module_snack")
          : currDataDelete.type === "course"
          ? t("feature.feature_cl.collection_action.course_snack")
          : t("feature.feature_cl.collection_action.program_snack");
      const successDelete = `${type} “${
        currDataDelete.type === "module"
          ? currDataDelete.fullname
          : currDataDelete.name
      }” ${t("feature.feature_cl.collection_action.has_been_remove")}`;
      const failedDelete = `Error Delete status = ` + statusDelete;
      mainState.setMessageSnack(
        statusDelete === 200 ? successDelete : failedDelete,
      );
      mainState.setOpenedSnack(true);

      setLoadingDelete(true);
    }
  }, [loadingDelete]);

  const cardStyle = {
    cardCollectionMobile: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      width: "100%",
      textAlign: "left",
    },
    cardCollection: {
      margin: 0,
      maxWidth: "228px",
      lineHeight: "normal",
      textAlign: "left",
      display: "flex",
      justifyContent: "center",
      flexDirection: "column",
      width: "228px",
    },
  }[isMobileVersion ? "cardCollectionMobile" : "cardCollection"];

  const handleProgramClick = (item) => {
    const to = typeRoute(
      item.type,
      item.content_library_id,
      item.type === "journey"
        ? item.id
        : item.type === "course"
        ? item.journey_id
        : item.journey_id, // 589 itu journey id untuk module
      item.type === "course" ? item.id : item.course_id, // 1526 itu course id untuk module
      item.type === "module" ? item.id : null,
    );
    mainState.setUrlBack(location.pathname);
    navigate(to, {
      state: { from: location.pathname, tab: flagChangeTab },
    });
  };

  const renderCardMobile = (item, index) => {
    const cardContent = (
      <Card
        key={index}
        bordered={false}
        data-id={index}
        ref-note-collection={item.id + "_" + item.type}
        className="card-collection-content-library"
        bodyStyle={styles.bodyStyle}
        style={{ width: "100%" }}
      >
        <Row style={cardStyle}>
          <Space
            direction={"horizontal"}
            style={styles.spaceContentLibraryMobile}
          >
            <div style={styles.badgeWrapperMobile}>
              <div
                style={{
                  display:
                    item.is_completed_collection === 1 ? "block" : "none",
                }}
              >
                <div style={styles.completeBadgeWrapperMobile}>
                  {t("feature.feature_cl.main_collection_card.completed")}
                </div>
              </div>
              <Image
                preview={false}
                width={"124px"}
                height={"107px"}
                style={styles.imageThumbnailMobile}
                src={checkType(item.type, "image", item)}
                fallback={defaultImage}
                alt="Thumbnail Collection Mobile"
              />
            </div>
            <Space
              direction="vertical"
              className="space-card-collection-content-library"
              style={styles.spaceTextMobile}
            >
              <div
                className="collection-type"
                style={styles.collectionTypeMobile}
              >
                {checkType(item.type, "type", item).toUpperCase()}
              </div>
              <div
                className="title-card-collection"
                style={styles.titleWrapperMobile}
              >
                <div
                  className="break-dots-second-line"
                  style={styles.titleProgramMobile}
                >
                  {checkType(item.type, "title", item)}
                </div>
              </div>
              <div
                className="desc-card-collection  break-dots-second-line"
                style={styles.programDescriptionMobile}
              >
                {checkType(item.type, "description", item)}
              </div>
            </Space>
          </Space>
        </Row>
      </Card>
    );

    return (
      <div
        data-index={index}
        key={index}
        style={{ width: "100%" }}
        onClick={() => handleProgramClick(item)}
      >
        {cardContent}
      </div>
    );
  };

  return (
    <div style={isMobileVersion ? styles.allWrapperMobile : styles.allWrapper}>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Roboto",
            colorPrimaryHover: backgroundCard,
            colorPrimaryActive: backgroundCard,
          },
        }}
      >
        <Row className="row-tab-collection">
          {loadingCollection ? (
            <Loader />
          ) : (
            <Flex
              className="h-100 w-100 wrapper-collection"
              wrap="wrap"
              style={isMobileVersion ? styles.gapFlexMobile : styles.gapFlex}
            >
              {collectionData && collectionData.length > 0
                ? collectionData.map((item, index) =>
                    isMobileVersion ? (
                      renderCardMobile(item, index)
                    ) : (
                      <Card
                        key={index}
                        bordered={false}
                        data-id={index}
                        ref-note-collection={item.id + "_" + item.type}
                        className="card-collection-content-library"
                        bodyStyle={styles.bodyStyle}
                      >
                        <Row style={cardStyle}>
                          <div style={styles.badgeWrapper}>
                            <div
                              style={{
                                display:
                                  item.is_completed_collection === 1
                                    ? "block"
                                    : "none",
                              }}
                            >
                              <div style={styles.completeBadgeWrapper}>
                                {t(
                                  "feature.feature_cl.main_collection_card.completed",
                                )}
                              </div>
                            </div>
                            <Image
                              preview={false}
                              width={228}
                              height={156}
                              style={styles.imageThumbnail}
                              src={checkType(item.type, "image", item)}
                              fallback={defaultImage}
                              alt="Thumbnail Collection"
                            />
                            {/* <Image preview={false} width={228} height={156} style={styles.imageThumbnail} src={item.thumbnail} fallback={defaultImage} alt="Thumbnail Collection" /> */}
                          </div>
                          <Space
                            direction="vertical"
                            className="space-card-collection-content-library"
                            style={styles.spaceStyle}
                          >
                            <div style={styles.wrapperBtn}>
                              <div
                                className="collection-type"
                                style={styles.collectionType}
                              >
                                {checkType(
                                  item.type,
                                  "type",
                                  item,
                                ).toUpperCase()}
                              </div>
                              <div className="delete-collection-wrapper">
                                <Tooltip
                                  title={t(
                                    "feature.feature_cl.main_collection_card.remove_from_collection",
                                  )}
                                  placement="left"
                                  arrow={false}
                                >
                                  <img
                                    className="btn-delete-collection"
                                    name="btn-delete-collection"
                                    data-index={index}
                                    src={i_delete_collection}
                                    alt="icon delete collection"
                                    onClick={() => removeCollection(item)}
                                  />
                                </Tooltip>
                              </div>
                            </div>
                            <div
                              className="title-card-collection"
                              style={styles.titleProgramWrapper}
                            >
                              <div
                                className="center-vertically-and-horizontally break-dots-second-line"
                                style={styles.titleProgram}
                              >
                                {checkType(item.type, "title", item)}
                              </div>
                            </div>
                            <div
                              className="desc-card-collection break-dots-second-line"
                              style={styles.programDescription}
                            >
                              {checkType(item.type, "description", item)}
                            </div>
                            <div>
                              <Link
                                to={typeRoute(
                                  item.type,
                                  item.content_library_id,
                                  item.type === "journey"
                                    ? item.id
                                    : item.type === "course"
                                    ? item.journey_id
                                    : item.journey_id, // 589 itu journey id untuk module
                                  item.type === "course"
                                    ? item.id
                                    : item.course_id, // 1526 itu course id untuk module
                                  item.type === "module" ? item.id : null,
                                )}
                                data-index={index}
                                name={"btn-enter-collection"}
                              >
                                <Button
                                  className={"btn-enter-collection"}
                                  block
                                  style={styles.btnStyle}
                                >
                                  {t(
                                    "feature.feature_cl.main_collection_card.enter",
                                  )}
                                </Button>
                              </Link>
                            </div>
                          </Space>
                        </Row>
                      </Card>
                    ),
                  )
                : emptyState()}
            </Flex>
          )}
        </Row>
      </ConfigProvider>

      <ModalConfirm
        isOpen={modalRemove}
        setIsOpen={setModalRemove}
        handleModal={handleRemove}
        message={t(
          "feature.feature_cl.main_collection_card.remove_from_collection_ques",
        )}
      />

      {/* <SnackBar /> */}
    </div>
  );
};

export default Collection;
