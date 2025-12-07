import React, { useState, useEffect, useRef } from "react";
import history from "history/browser";
import {
  ConfigProvider,
  Layout,
  Row,
  Col,
  Collapse,
  Flex,
  List,
  Skeleton,
  Steps,
  Divider,
  Tooltip,
  Splitter,
} from "antd";
import ICheck from "../../../../../../assets/images/svgs/ic_checklist_listmodule.svg";
import IArrowModule from "../../../../../../assets/images/svgs/ic_arrowmodule_listmodule.svg";
import ILocked from "../../../../../../assets/images/svgs/ic_locked_listmodule.svg";
import { useNavigate } from "react-router-dom";
import { Outlet, useOutletContext, useLocation } from "react-router-dom";
import {
  DownOutlined,
  UpOutlined,
  CheckOutlined,
  UnlockFilled,
  LockFilled,
  RightOutlined,
} from "@ant-design/icons";
import useActions from "./hooks/useActions";
import { useDispatch, useSelector } from "react-redux";
import { setModuleClicked } from "../../../../../../redux/features/main/searchSlice";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

// color config
import {
  textTitleMyLearningJourney,
  textListModule,
  iconCheckModuleBackground,
  backgroundCard,
  colorIconChevronCollapse,
  ColorPrimary,
} from "../../../../../../config/constant/color/index";
import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";

const { Sider, Content } = Layout;

const LearningLibraryPages = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const moduleClicked = useSelector((state) => state.search.moduleClicked);
  const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
  const dispatch = useDispatch();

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

  const moduleRef = useRef(null);
  const screens = useBreakpoint();
  const isMobileVersionXS = screens.xs;
  const isScallingVersion =
    (window.innerWidth <= 991 && window.innerWidth >= 768) ||
    window.innerWidth === 581;

  var genurl = window.location.pathname;

  let navigate = useNavigate();
  const [activeKeys, setActiveKeys] = useState([]);
  const [courseId, setCourseId] = useState(0);
  const [moduleId, setModuleId] = useState(0);
  const [modified, setModifiedItems] = useState([]);
  const [listModule, setListModule] = useState([]);
  const [listModuleSupport, setListModuleSupport] = useState([]);
  const [loadingLM, setLoadingLM] = useState(true);
  const [activeModuleKeys, setActiveModuleKeys] = useState();
  const [moduleType, setModuleType] = useState("");
  const [hiddenClick, setHiddenClick] = useState(0);
  const [linkStream, setLinkStream] = useState("");
  const [prevKeys, setPrevKeys] = useState();
  const [tempModId, setTempModId] = useState(0);

  const [moduleStream, setModuleStream] = useState();
  const [idxOpenedModule, setIdxOpenedModule] = useState(0);
  const [checkModalQuit, setCheckModalQuit] = useState(false);
  const [refreshListModule, setRefreshListModule] = useState(false);
  const [doneAppendListModule, setDoneAppendListModule] = useState(false);
  const [loc, setLoc] = useState(genurl);

  const reFetchLeftSection = mainState.reFetchLeftSection;
  const setRefetchLeftSection = mainState.setRefetchLeftSection;

  const {
    journey,
    journeyId,
    lengthCourse,
    percentCompleteCourse,
    collapsedItems,
    loadingLP,
    setPercentCompleteCourse,
    idContent,
  } = useActions(
    mainState,
    loading,
    listJourney,
    courseId,
    checkModalQuit,
    activeKeys,
    prevKeys,
    refreshListModule,
    setRefreshListModule,
    setLoadingLM,
    setListModule,
    setListModuleSupport,
    setHiddenClick,
    reFetchLeftSection,
    setRefetchLeftSection,
    setDoneAppendListModule,
  );

  const outletProps = {
    journey,
    lengthCourse,
    percentCompleteCourse,
    journeyId,
    courseId,
    moduleId,
    loadingLP,
    loadingLM,
    allJourneyData,
    moduleStream,
    idxOpenedModule,
    mainState,
    hiddenClick,
    linkStream,
    reFetchLeftSection,
    setCheckModalQuit,
    setLinkStream,
    setHiddenClick,
    setListModule,
    setListModuleSupport,
    setLoadingLM,
    setModuleStream,
    setIdxOpenedModule,
    setRefetchLeftSection,
    setPercentCompleteCourse,
    setRefreshListModule,
  };

  const location = useLocation();
  const locPathname = location.pathname;
  const arrId = locPathname.split("/");
  // Get the moduleId after "module" in the URL path
  const moduleIndex = arrId.indexOf("module");
  const idModule = moduleIndex !== -1 ? arrId[moduleIndex + 1] : undefined;
  const unVisibleSliderInModulPage = !!(
    locPathname ===
      (idModule &&
        `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/module/${idModule}`) ||
    (idModule &&
      `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/supporting/${idModule}`)
  );

  const isPageModulePlay = !!(
    locPathname ===
    (idModule &&
      `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/module/${idModule}/play`)
  );

  const modifiedItems = (items) => {
    const modified = items.map((item, index) => {
      checkStringLengthPerCourse(item.name, item.id);
      return {
        id: item.id,
        journey_id: item.journey_id,
        isopen: item.isopen,
        is_completed: item.is_completed,
        status: item.status,
        key: index + 1,
        label: (
          <Col
            data-index={index}
            id="dropdown-list-course-program"
            data-id={item.id}
          >
            {isMobileVersion && (
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: "400",
                  marginBottom: "0",
                  color: "#67686D",
                }}
              >
                {t("feature.feature_cl.course_desc.course_cap")} {index + 1}
              </p>
            )}
            {isMobileVersion ? (
              <div
                style={styles.tooltipText}
                className="title-course"
                id="id-title-course-collapsed"
              >
                {item.name}
              </div>
            ) : (
              <Tooltip
                mouseEnterDelay={1}
                arrow={false}
                placement="topLeft"
                title={putTooltipCourse(item.name, item.id)}
              >
                <div
                  style={styles.tooltipText}
                  className="title-course"
                  id="id-title-course-collapsed"
                >
                  {item.name}
                </div>
              </Tooltip>
            )}
            <div
              style={styles.essentialCompletion}
              className="spec-completed-modules"
            >
              {item.total_module}{" "}
              {t("feature.feature_cl.program_desc.essential_modules")}
            </div>
          </Col>
        ),
        children: null,
      };
    });

    setModifiedItems([...modified]);
  };

  const checkStringLengthPerCourse = (fullname, id) => {
    const hidden_el = document.getElementById("hidden-el-course");
    const spanCurrentCourse = document.createElement("span");
    const spanCompareCourse = document.createElement("span");

    // set hidden span attribute
    spanCurrentCourse.setAttribute("id", "spancurrcourse-" + id);
    spanCurrentCourse.setAttribute("wd", "310");
    spanCompareCourse.setAttribute("id", "spancomprcourse-" + id);

    spanCompareCourse.style.cssText =
      "width:fit-content;color:transparent;position:absolute;font-size:14px;";

    spanCompareCourse.innerHTML = fullname;

    // Append the element
    hidden_el.appendChild(spanCurrentCourse);
    hidden_el.appendChild(spanCompareCourse);
  };

  const putTooltipCourse = (fullname, id) => {
    const spanCurrentCourse = document.getElementById("spancurrcourse-" + id);
    const spanCompareCourse = document.getElementById("spancomprcourse-" + id);

    var spanCurrentCoursewidthattr = spanCurrentCourse.getAttribute("wd");
    var spanCompareCoursewidth = spanCompareCourse.offsetWidth;

    // compare span on antd Steps to span on original width
    if (spanCurrentCoursewidthattr < spanCompareCoursewidth + 7) {
      return fullname;
    } else {
      return "";
    }
  };

  const collapsedOnChange = (act) => {
    // clear hidden-el everytime collapsedChange
    const hidden_el = document.getElementById("hidden-el");
    hidden_el.innerHTML = "";

    // meaning if collapsed open then array length increase, if close array length decrease
    // console.log(act)
    if (act.length > 0) {
      getLastKey(act);
      setActiveKeys([...act]);
    } else {
      getLastKey(activeKeys);
    }
    setPrevKeys(activeKeys);
    mainState.setDefaultKeyListCourse(activeKeys);
  };

  const highlightCourseTitle = () => {
    const windowUrl = window.location.pathname;

    // check for highlight course title
    const allActiveCourse = document.querySelectorAll(
      ".ant-collapse-item-active",
    );

    // remove all active title
    document
      .querySelectorAll("#id-title-course-collapsed")
      .forEach((e) => e.classList.remove("title-active"));

    // check if there are active Course or not
    const idTitleCourse =
      allActiveCourse.length > 0
        ? document.querySelector(
            ".ant-collapse-item-active #id-title-course-collapsed",
          )
        : document.querySelector(
            ".ant-collapse-item:nth-child(" +
              parseInt(activeKeys[0]) +
              ") #id-title-course-collapsed",
          );

    const arrId = windowUrl.split("/");
    const coursePost = arrId.indexOf("course");
    coursePost === arrId.length - 2
      ? idTitleCourse.classList.add("title-active")
      : idTitleCourse.classList.remove("title-active");
  };

  const listLoader = (data, datatotalSupport) => {
    const listmodule = [];
    const listModuleSupport = [];
    for (var i = 0; i < data; i++) {
      listmodule.push(i);
    }
    for (var i = 0; i < datatotalSupport; i++) {
      listModuleSupport.push(i);
    }

    const loaderAll = (
      <>
        <ul style={styles.ulSkeletonLoader}>
          {listmodule.map((item, idx) => {
            return (
              <li
                style={styles.liSkeletonLoader}
                className="skeleton-module"
                key={idx}
              >
                <Skeleton.Avatar
                  active
                  size={24}
                  style={styles.avatarSkeletonLoader}
                />
                <Skeleton.Input
                  active
                  size={24}
                  className="skeleton-module-title"
                />
                <Skeleton.Input
                  active
                  size={24}
                  className="skeleton-module-category"
                />
              </li>
            );
          })}
        </ul>
        {datatotalSupport > 0 ? (
          <>
            <div style={styles.supportingSkeletonText}>
              {t("feature.feature_cl.course_desc.supporting_modules")}
            </div>
            <ul style={styles.ulSupportingSkeletonLoader}>
              {listModuleSupport.map((item, idx) => {
                return (
                  <li
                    style={styles.liSupportingSkeletonLoader}
                    className="skeleton-module"
                    key={idx}
                  >
                    <Skeleton.Avatar
                      active
                      size={24}
                      style={styles.avatarSupportingSkeletonLoader}
                    />
                    <Skeleton.Input
                      active
                      size={24}
                      className="skeleton-module-title"
                    />
                    <Skeleton.Input
                      active
                      size={24}
                      className="skeleton-module-category"
                    />
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}
      </>
    );
    modified[parseInt(activeKeys[0]) - 1].children = loaderAll;
    setModifiedItems([...modified]);
  };

  const appendListModule = (activeKeys) => {
    if (activeKeys.length > 0) {
      // only for label purpose
      const modifiedNew = collapsedItems.map((item, index) => {
        checkStringLengthPerCourse(item.name, item.id);
        return {
          label: (
            <Col
              data-index={index}
              id="dropdown-list-course-program"
              data-id={item.id}
            >
              {isMobileVersion && (
                <p
                  style={{
                    fontSize: "10px",
                    fontWeight: "400",
                    marginBottom: "0",
                    color: "#67686D",
                  }}
                >
                  {t("feature.feature_cl.main_collection_card.course_cap")}{" "}
                  {index + 1}
                </p>
              )}
              {isMobileVersion ? (
                <div
                  style={styles.tooltipText}
                  className="title-course"
                  id="id-title-course-collapsed"
                >
                  {item.name}
                </div>
              ) : (
                <Tooltip
                  mouseEnterDelay={1}
                  arrow={false}
                  placement="topLeft"
                  title={putTooltipCourse(item.name, item.id)}
                >
                  <div
                    style={styles.tooltipText}
                    className="title-course"
                    id="id-title-course-collapsed"
                  >
                    {item.name}
                  </div>
                </Tooltip>
              )}
              <div
                style={styles.essentialCompletion}
                className="spec-completed-modules"
              >
                {item.total_module}{" "}
                {t("feature.feature_cl.program_desc.essential_modules")}
              </div>
            </Col>
          ),
        };
      });

      const modules = listModule.modules;
      const modulesSupport = listModuleSupport.modules;
      // remove all children first
      for (const key in modified) {
        modified[key].label = modifiedNew[key].label;
        modified[key].children = "";
      }

      // create new children
      activeKeys.map((item) => {
        modified[parseInt(activeKeys[0]) - 1].children = createListModule(
          modules,
          modulesSupport,
        );
      });

      setModifiedItems([...modified]);
      setDoneAppendListModule(true);
    }
  };

  const checkStringLengthPerModule = (fullname, category, id) => {
    const hidden_el = document.getElementById("hidden-el");
    const spanCurrent = document.createElement("span");
    const spanCompare = document.createElement("span");

    // set hidden span attribute
    spanCurrent.setAttribute("id", "spancurr-" + id);
    spanCurrent.setAttribute(
      "wd",
      category !== undefined && category !== "" ? "180" : "260",
    );
    spanCompare.setAttribute("id", "spancompr-" + id);

    spanCompare.style.cssText =
      "width:fit-content;color:transparent;position:absolute;font-size:12px;";

    spanCompare.innerHTML = fullname;

    // Append the element
    hidden_el.appendChild(spanCurrent);
    hidden_el.appendChild(spanCompare);
  };

  const putTooltip = (fullname, id) => {
    const spanCurrent = document.getElementById("spancurr-" + id);
    const spanCompare = document.getElementById("spancompr-" + id);

    var spanCurrentwidthattr = spanCurrent.getAttribute("wd");
    var spanComparewidth = spanCompare.offsetWidth;

    // compare span on antd Steps to span on original width
    if (spanCurrentwidthattr < spanComparewidth + 7) {
      return fullname;
    } else {
      return "";
    }
  };

  const createListModule = (data, dataSupport) => {
    // init one by one variable to collect number and not number from key summary
    var arrNumbItems = [];
    var arrNotNumbItems = [];

    var arrNumbItemsSupport = [];
    var arrNotNumbItemsSupport = [];

    // differenciate item that has summary number and not has summary number
    if (data.length > 0) {
      for (var i = 0; i < data.length; i++) {
        if (data[i].summary.indexOf("<p") === -1 && data[i].summary !== "") {
          arrNumbItems.push(data[i]);
        } else {
          arrNotNumbItems.push(data[i]);
        }
      }
    }

    // combine them [number, number, ..., not_number, not_number, ...]
    var arrItemsCombine =
      data.length > 0
        ? arrNumbItems
            .sort((a, b) => parseInt(a.summary) - parseInt(b.summary))
            .concat(arrNotNumbItems)
        : [];

    const items =
      data.length > 0
        ? arrItemsCombine.map((item, idx, arr) => {
            checkStringLengthPerModule(item.fullname, item.category, item.id);
            return {
              title: (
                <div
                  data-index={idx}
                  data-id={item.id}
                  id="list-data-module-program"
                  style={styles.titleWrapperListModule}
                  className={`module-ess-cl steps-module ${
                    item.is_complete === 0
                      ? item.isopen === 1
                        ? "module-unlock"
                        : "module-locked"
                      : "module-completed"
                  }`}
                >
                  <div style={styles.titleWrapperChild}>
                    <span
                      // style={
                      //   isMobileVersion
                      //     ? styles.moduleTextNumberingMobile
                      //     : styles.moduleTextNumbering
                      // }
                      style={{
                        fontSize: "12px",
                        fontWeight: "500",
                        marginRight: "6px",
                        width: isMobileVersionXS
                          ? "25%"
                          : isScallingVersion
                          ? "12vw"
                          : "60px",
                      }}
                    >
                      {t("feature.feature_cl.main_collection_card.module")}{" "}
                      {item.summary.indexOf("<p") === -1 && item.summary !== ""
                        ? parseInt(item.summary)
                        : null}
                    </span>
                    <span
                      className="title-module"
                      style={{
                        fontSize: "12px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        width: isMobileVersion
                          ? "48vw"
                          : item.category !== undefined && item.category !== ""
                          ? "180px"
                          : "260px",
                        marginRight: isMobileVersion ? "6px" : "unset",
                      }}
                    >
                      {isMobileVersion ? (
                        item.fullname
                      ) : (
                        <Tooltip
                          mouseEnterDelay={1}
                          arrow={false}
                          placement="topLeft"
                          title={putTooltip(item.fullname, item.id)}
                        >
                          {item.fullname}
                        </Tooltip>
                      )}
                    </span>
                    <span
                      className="category-module"
                      style={{
                        fontSize: "12px",
                        fontWeight: "400",
                        color: textListModule,
                        width: isMobileVersion ? "19vw" : "80px",
                        textAlign: "right",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display:
                          item.category !== undefined && item.category !== ""
                            ? "block"
                            : isMobileVersion
                            ? "block"
                            : "none",
                      }}
                    >
                      {item.category}
                    </span>
                    <Divider
                      style={{
                        position: "absolute",
                        top: "10px",
                        display: idx + 1 === arr.length ? "none" : "block",
                      }}
                    />
                  </div>
                </div>
              ),
              icon: (
                <div
                  className={`${
                    item.is_complete === 0
                      ? item.isopen === 1
                        ? "module-unlock"
                        : "module-locked"
                      : "module-completed"
                  }`}
                  style={{
                    background:
                      item.is_complete === 0
                        ? item.isopen === 1
                          ? backgroundCard
                          : textListModule
                        : iconCheckModuleBackground,
                    color: textTitleMyLearningJourney,
                    borderRadius: "50%",
                    width: "24px",
                    height: "24px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    border:
                      item.is_complete === 0
                        ? item.isopen === 1
                          ? "unset"
                          : "unset"
                        : "2px solid " + backgroundCard,
                  }}
                >
                  {item.is_complete === 0 ? (
                    item.isopen === 1 ? (
                      <img src={IArrowModule} alt="Icon Arrow Module" />
                    ) : (
                      <img src={ILocked} alt="Icon Locked Module" />
                    )
                  ) : (
                    <img src={ICheck} alt="Icon Checklist Module" />
                  )}
                </div>
              ),
            };
          })
        : null;

    // differenciate item that has summary number and not has summary number
    if (dataSupport.length > 0) {
      for (var l = 0; l < dataSupport.length; l++) {
        if (
          dataSupport[l].summary.indexOf("<p") === -1 &&
          dataSupport[l].summary !== ""
        ) {
          arrNumbItemsSupport.push(dataSupport[l]);
        } else {
          arrNotNumbItemsSupport.push(dataSupport[l]);
        }
      }
    }

    // combine them [number, number, ..., not_number, not_number, ...]
    var arrItemsSupportCombine =
      dataSupport.length > 0
        ? arrNumbItemsSupport
            .sort((a, b) => parseInt(a.summary) - parseInt(b.summary))
            .concat(arrNotNumbItemsSupport)
        : [];

    const itemsSupport =
      dataSupport.length > 0
        ? arrItemsSupportCombine.map((item, idx, arr) => {
            checkStringLengthPerModule(item.fullname, item.category, item.id);
            return {
              title: (
                <div
                  data-index={idx}
                  data-id={item.id}
                  id="list-data-module-program"
                  style={styles.titleWrapperListModuleSupport}
                  className={`module-supp-cl steps-module ${
                    item.is_complete === 0
                      ? item.isopen === 1
                        ? "module-unlock"
                        : "module-locked"
                      : "module-completed"
                  }`}
                >
                  <div
                    style={
                      isMobileVersion
                        ? styles.titleWrapperChild
                        : styles.titleWrapperChildListModuleSupport
                    }
                  >
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: "500",
                        marginRight: "6px",
                        width: isMobileVersionXS
                          ? "25%"
                          : isScallingVersion
                          ? "12vw"
                          : "60px",
                      }}
                    >
                      {t("feature.feature_cl.main_collection_card.module")}{" "}
                      {item.summary.indexOf("<p") === -1 && item.summary !== ""
                        ? parseInt(item.summary)
                        : null}
                    </span>
                    <span
                      className="title-module"
                      style={{
                        fontSize: "12px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        width: isMobileVersion
                          ? "48vw"
                          : item.category !== undefined && item.category !== ""
                          ? "180px"
                          : "260px",
                        marginRight: isMobileVersion ? "6px" : "unset",
                      }}
                    >
                      {isMobileVersion ? (
                        item.fullname
                      ) : (
                        <Tooltip
                          mouseEnterDelay={1}
                          arrow={false}
                          placement="topLeft"
                          title={putTooltip(item.fullname, item.id)}
                        >
                          {item.fullname}
                        </Tooltip>
                      )}
                    </span>
                    <span
                      className="category-module"
                      style={{
                        fontSize: "12px",
                        fontWeight: "400",
                        color: textListModule,
                        width: isMobileVersion ? "19vw" : "80px",
                        textAlign: "right",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display:
                          item.category !== undefined && item.category !== ""
                            ? "block"
                            : "none",
                      }}
                    >
                      {item.category}
                    </span>
                    <Divider
                      style={{
                        position: "absolute",
                        top: "10px",
                        display: idx + 1 === arr.length ? "none" : "block",
                      }}
                    />
                  </div>
                </div>
              ),
              icon: (
                <div
                  className="module-unlock"
                  style={{
                    background:
                      item.is_complete === 0
                        ? item.isopen === 1
                          ? backgroundCard
                          : textListModule
                        : iconCheckModuleBackground,
                    color: textTitleMyLearningJourney,
                    borderRadius: "50%",
                    width: "24px",
                    height: "24px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    border:
                      item.is_complete === 0
                        ? item.isopen === 1
                          ? "unset"
                          : "unset"
                        : "2px solid " + backgroundCard,
                  }}
                >
                  {item.is_complete === 0 ? (
                    item.isopen === 1 ? (
                      <img src={IArrowModule} alt="Icon Arrow Module" />
                    ) : (
                      <img src={ILocked} alt="Icon Locked Module" />
                    )
                  ) : (
                    <img src={ICheck} alt="Icon Checklist Module" />
                  )}
                </div>
              ),
            };
          })
        : null;

    const handleActiveModule = (key) => {
      // set active Module keys for changes useEffect
      setActiveModuleKeys(key + "_" + moduleId);

      const curr = document.querySelectorAll(".ant-steps-item")[key];
      // const classStatus = curr.querySelector("#list-data-module-program")
      // if(classStatus.classList.contains("module-locked") === false) {
      // remove custom class active first
      const allsteps = document.querySelectorAll(".ant-steps-item.active-step");
      if (allsteps.length > 0) {
        document
          .querySelectorAll(".active-step")
          .forEach((e) => e.classList.remove("active-step"));
      }

      curr.classList.add("active-step");
      // }
    };

    const onChangeStep = (data) => {
      const openedModule = listModule.modules[data];

      setModuleType("module-desc");
      setModuleId(openedModule.id);

      // add new class to current step
      handleActiveModule(data);
      // if(openedModule.isopen === 1) handleActiveModule(data)
    };

    const onChangeStepSupport = (data) => {
      const openedModuleSupport = listModuleSupport.modules[data];

      setModuleType("module-support-desc");
      setModuleId(openedModuleSupport.id);

      // add new class to current step
      handleActiveModule(listModule.modules.length + data);
      // if(openedModuleSupport.isopen === 1) handleActiveModule(listModule.modules.length + data)
    };

    return (
      <>
        {items !== null && items !== undefined ? (
          <>
            <Steps
              className="step-module"
              direction="vertical"
              size="small"
              current={false}
              onChange={(e) => onChangeStep(e)}
              items={items}
            />
          </>
        ) : (
          "-"
        )}
        {itemsSupport !== null && itemsSupport !== undefined ? (
          <>
            <div style={styles.textSupportingModules}>
              {t("feature.feature_cl.course_desc.supporting_modules")}
            </div>
            <Steps
              className="step-module"
              direction="vertical"
              size="small"
              current={false}
              onChange={(e) => onChangeStepSupport(e)}
              items={itemsSupport}
            />
          </>
        ) : null}
      </>
    );
  };

  const queryParams = new URLSearchParams(location.search);
  const hasParamFromHome = queryParams.has("from");

  const handleOpenedNavigate = (
    status,
    journeyId,
    courseId,
    moduleId = null,
  ) => {
    // console.log('di learningpages',mainState.popupStream.status)
    // console.log(moduleId)

    switch (status) {
      case "module-desc":
        {
          const to =
            "/content-library/academy/" +
            idContent +
            "/journey/" +
            journeyId +
            "/course/" +
            courseId +
            "/module/" +
            moduleId;

          if (isMobileVersion && !activeModuleKeys) {
            history.replace(
              hasParamFromHome
                ? `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/module/${moduleId}?from=home`
                : to,
            );
          } else {
            history.replace(to);
          }

          mainState.setPopupStream((prevState) => {
            return {
              ...prevState,
              url: to,
            };
          });

          if (mainState.popupStream.status === false) {
            if (isMobileVersion && !activeModuleKeys) {
              navigate(
                hasParamFromHome
                  ? `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/module/${moduleId}?from=home`
                  : to,
              );
            } else {
              navigate(to);
            }
          }

          setHiddenClick(moduleId);
        }
        break;
      case "module-support-desc":
        {
          const to =
            "/content-library/academy/" +
            idContent +
            "/journey/" +
            journeyId +
            "/course/" +
            courseId +
            "/supporting/" +
            moduleId;

          if (isMobileVersion && !activeModuleKeys) {
            history.replace(
              hasParamFromHome
                ? `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/supporting/${moduleId}?from=home`
                : to,
            );
          } else {
            history.replace(to);
          }

          mainState.setPopupStream((prevState) => {
            return {
              ...prevState,
              url: to,
            };
          });

          if (mainState.popupStream.status === false) {
            if (isMobileVersion && !activeModuleKeys) {
              navigate(
                hasParamFromHome
                  ? `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}/supporting/${moduleId}?from=home`
                  : to,
              );
            } else {
              navigate(to);
            }
          }

          setHiddenClick(moduleId);
        }
        break;
      case "course-desc":
        {
          const to =
            "/content-library/academy/" +
            idContent +
            "/journey/" +
            journeyId +
            "/course/" +
            courseId;
          if (isMobileVersion && !activeModuleKeys) {
            history.replace(
              hasParamFromHome
                ? `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}?from=home`
                : to,
            );
          } else {
            history.replace(to);
          }

          mainState.setPopupStream((prevState) => {
            return {
              ...prevState,
              url: to,
            };
          });

          if (mainState.popupStream.status === false) {
            if (isMobileVersion && !activeModuleKeys) {
              navigate(
                hasParamFromHome
                  ? `/content-library/academy/${idContent}/journey/${journeyId}/course/${courseId}?from=home`
                  : to,
              );
            } else {
              navigate(to);
            }
          }

          setHiddenClick(moduleId);
        }
        break;
      default:
        navigate("/content-library");
    }

    highlightCourseTitle();
    setActiveModuleKeys(null);
  };

  const getLastKey = (activeKey) => {
    // get key on last of the array
    const currActive = parseInt(activeKey[activeKey.length - 1]);
    const currData = modified[currActive - 1];

    // get list module from api to append to bullet
    // fetchListModule(journeyId, currData.id)

    handleOpenedNavigate("course-desc", journeyId, currData.id);
    setCourseId(currData.id);
  };

  useEffect(() => {
    setTimeout(() => {
      if (loadingLM === false && reFetchLeftSection === false)
        appendListModule(activeKeys);
    }, 100);
  }, [loadingLM, reFetchLeftSection, reRenderMenu]);

  useEffect(() => {
    if (collapsedItems.length !== 0) {
      modifiedItems(collapsedItems);
    }
  }, [collapsedItems, reRenderMenu]);

  useEffect(() => {
    if (moduleType !== undefined && moduleType !== "")
      handleOpenedNavigate(moduleType, journeyId, courseId, moduleId);
  }, [activeModuleKeys]);

  useEffect(() => {
    if (
      activeKeys.length > 0 &&
      parseInt(prevKeys[0]) !== parseInt(activeKeys[0])
    )
      listLoader(
        collapsedItems[parseInt(activeKeys[0]) - 1].total_module,
        collapsedItems[parseInt(activeKeys[0]) - 1].total_module_support,
      );
  }, [activeKeys, reRenderMenu]);

  useEffect(() => {
    const url = window.location.pathname;
    const arrId = url.split("/");
    const courseIdPosition = arrId.indexOf("course");

    if (courseIdPosition !== -1) {
      const currentCourseId = parseInt(arrId[courseIdPosition + 1]);
      if (
        currentCourseId !== null &&
        modified.length !== 0 &&
        activeKeys.length === 0
      )
        autoClickCourse(currentCourseId.toString());
    }
  }, [modified]);

  const autoClickCourse = (id) => {
    mainState.setDefaultKeyListCourse(id);
    document
      .querySelectorAll("#dropdown-list-course-program")
      .forEach((e, idx) => {
        if (e.getAttribute("data-id") === id) {
          e.click();
        }
      });
  };

  const autoClickModule = () => {
    const arrId = loc.split("/");
    const moduleIdPosition = arrId.indexOf("module");
    const moduleSupportIdPosition = arrId.indexOf("supporting");
    // console.log(loc)

    if (moduleIdPosition > -1) {
      document
        .querySelectorAll("#list-data-module-program")
        .forEach((e, idx) => {
          if (
            parseInt(e.getAttribute("data-id")) ===
            parseInt(arrId[arrId.length - 1])
          ) {
            e.closest(".ant-steps-item-content").click();
          }
        });
      setLoc(null);
    }

    if (moduleSupportIdPosition > -1) {
      document
        .querySelectorAll("#list-data-module-program")
        .forEach((e, idx) => {
          if (
            parseInt(e.getAttribute("data-id")) ===
            parseInt(arrId[arrId.length - 1])
          ) {
            e.closest(".ant-steps-item-content").click();
          }
        });
      setLoc(null);
    }
  };

  useEffect(() => {
    if (doneAppendListModule === true && loc !== null && loc !== undefined)
      autoClickModule();
  }, [doneAppendListModule]);

  useEffect(() => {
    if (moduleClicked === 1) {
      const url = window.location.pathname;
      const arrId = url.split("/");
      const moduleIdPost =
        arrId.indexOf("module") > -1
          ? arrId.indexOf("module")
          : arrId.indexOf("supporting");

      const currentModuleId = parseInt(arrId[moduleIdPost + 1]);
      setTempModId(currentModuleId);
    }
  }, []);

  useEffect(() => {
    if (loadingLM === false && moduleClicked === 1) autoClickModuleSearch();
  }, [loadingLM]);

  const autoClickModuleSearch = () => {
    setTimeout(() => {
      // auto click module essential
      document.querySelectorAll(".module-ess").forEach((e, idx) => {
        if (e.getAttribute("data-id") === tempModId.toString()) {
          e.click();
          dispatch(setModuleClicked(0));
          setTempModId(0);
        }
      });

      // auto click module support
      document.querySelectorAll(".module-supp").forEach((e, idx) => {
        if (e.getAttribute("data-id") === tempModId.toString()) {
          e.click();
          dispatch(setModuleClicked(0));
          setTempModId(0);
        }
      });
    }, 500);
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Collapse: styles.themeComponentsCollapse,
          Divider: styles.themeComponentsDivider,
        },
        token: styles.themeToken,
      }}
    >
      {isMobileVersion ? (
        <Layout style={styles.layoutStyle}>
          <Layout hasSider style={{ display: "block" }}>
            <>
              <Content
                className="mh-100"
                style={
                  isPageModulePlay
                    ? styles.contentWrapperMobilePageModulePlay
                    : styles.contentWrapperMobilePage
                }
              >
                <Outlet context={[outletProps]} />
                <div id="hidden-el" style={styles.hiddenEl}></div>
                <div id="hidden-el-course" style={styles.hiddenEl}></div>
              </Content>
              <Sider
                width={"auto"}
                style={
                  isPageModulePlay
                    ? styles.siderStyleMobilePageModulePlay
                    : styles.siderStyleMobile
                }
              >
                <div
                  className="w-100 h-100"
                  style={
                    unVisibleSliderInModulPage
                      ? styles.sliderChildWrapperMobile
                      : styles.siderChildWrapper
                  }
                >
                  <div className="w-100" style={styles.siderHeadWrapper}>
                    {loadingLP ? (
                      <div style={styles.siderHeadChildWrapperSkeletionMobile}>
                        <Skeleton.Input
                          active
                          size={28}
                          style={styles.siderHeadSkeletonLoader}
                        />
                      </div>
                    ) : (
                      <div style={styles.siderHeadChildWrapperMobile}>
                        {lengthCourse > 1 ? (
                          <span style={styles.textLengthCourseMobile}>
                            {lengthCourse}{" "}
                            {t("feature.feature_cl.program_desc.courses")}
                            &nbsp;&nbsp;&nbsp;
                          </span>
                        ) : (
                          <span style={styles.textLengthCourseMobile}>
                            {lengthCourse}{" "}
                            {t("feature.feature_cl.program_desc.course")}
                            &nbsp;&nbsp;&nbsp;
                          </span>
                        )}
                        {/* <span style={styles.textPercentCompleteCourseMobile}>
                          {percentCompleteCourse}%{" "}
                          {t("feature.feature_cl.program_desc.course")}
                        </span> */}
                      </div>
                    )}
                  </div>
                  <div className="w-100 h-100" style={styles.collapseWrapper}>
                    <Collapse
                      className="align-items-center collapsed-learning-journey"
                      style={styles.collapseStyle}
                      expandIconPosition="end"
                      expandIcon={({ isActive }) => (
                        <span style={styles.collapseButtonStyleMobile}>
                          {isActive ? (
                            <UpOutlined
                              style={{
                                color: ColorPrimary,
                              }}
                            />
                          ) : (
                            <RightOutlined
                              style={{
                                color: ColorPrimary,
                              }}
                            />
                          )}
                        </span>
                      )}
                      bordered={false}
                      accordion={true}
                      destroyInactivePanel={true}
                      onChange={collapsedOnChange}
                      items={modified}
                    />
                  </div>
                </div>
              </Sider>
            </>
          </Layout>
        </Layout>
      ) : (
        <Splitter
          className="spliter-content-library"
          style={
            isMobileVersion ? styles.layoutStyleMobile : styles.layoutStyle
          }
        >
          <Splitter.Panel
            defaultSize={390}
            min="20%"
            max={390}
            style={styles.siderStyle}
          >
            <div className="w-100 h-100" style={styles.siderChildWrapper}>
              <div className="w-100" style={styles.siderHeadWrapper}>
                {loadingLP ? (
                  <div style={styles.siderHeadChildWrapperSkeletion}>
                    <Skeleton.Input
                      active
                      size={28}
                      style={styles.siderHeadSkeletonLoader}
                    />
                  </div>
                ) : (
                  <div style={styles.siderHeadChildWrapper}>
                    {lengthCourse > 1 ? (
                      <span style={styles.textLengthCourse}>
                        {lengthCourse}{" "}
                        {t("feature.feature_cl.program_desc.courses")}
                        &nbsp;&nbsp;&nbsp;
                      </span>
                    ) : (
                      <span style={styles.textLengthCourse}>
                        {lengthCourse}{" "}
                        {t("feature.feature_cl.program_desc.course")}
                        &nbsp;&nbsp;&nbsp;
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="w-100 h-100" style={styles.collapseWrapper}>
                <Collapse
                  className="align-items-center collapsed-learning-journey"
                  style={styles.collapseStyle}
                  expandIconPosition="end"
                  expandIcon={({ isActive }) => (
                    <span style={styles.collapseButtonStyle}>
                      {isActive ? (
                        <UpOutlined style={styles.colorCollapse} />
                      ) : (
                        <DownOutlined style={styles.colorCollapse} />
                      )}
                    </span>
                  )}
                  bordered={false}
                  accordion={true}
                  destroyInactivePanel={true}
                  onChange={collapsedOnChange}
                  items={modified}
                />
              </div>
            </div>
          </Splitter.Panel>
          <Splitter.Panel className="mh-100" style={styles.contentWrapper}>
            <Outlet context={[outletProps]} />
            <div id="hidden-el" style={styles.hiddenEl}></div>
            <div id="hidden-el-course" style={styles.hiddenEl}></div>
          </Splitter.Panel>
        </Splitter>
      )}
      {/* <Layout style={styles.layoutStyle}>
                <Layout hasSider>
                <Sider width={390} style={styles.siderStyle}>
                        <div className='w-100 h-100' style={styles.siderChildWrapper}>
                                <div className='w-100' style={styles.siderHeadWrapper}>
                                    {
                                        loadingLP ? 
                                        <div style={styles.siderHeadChildWrapperSkeletion}>
                                            <Skeleton.Input active size={28} style={styles.siderHeadSkeletonLoader} />
                                        </div>
                                        :
                                        <div style={styles.siderHeadChildWrapper}>
                                            {
                                                lengthCourse > 1 ?
                                                <span style={styles.textLengthCourse}>{lengthCourse} {t('feature.feature_cl.program_desc.courses')}&nbsp;&nbsp;&nbsp;</span> :
                                                <span style={styles.textLengthCourse}>{lengthCourse} {t('feature.feature_cl.program_desc.course')}&nbsp;&nbsp;&nbsp;</span>
                                            }
                                        </div>
                                    }
                                </div>
                                <div className='w-100 h-100' style={styles.collapseWrapper}>
                                    <Collapse
                                        className='align-items-center collapsed-learning-journey'
                                        style={styles.collapseStyle}
                                        expandIconPosition='end'
                                        expandIcon={({ isActive }) => 
                                            <span style={styles.collapseButtonStyle}>
                                                {isActive ? <UpOutlined style={styles.colorCollapse} /> : <DownOutlined style={styles.colorCollapse} />}
                                            </span>}
                                        bordered={false}
                                        accordion={true}
                                        destroyInactivePanel={true}
                                        onChange={collapsedOnChange}
                                        items={modified}
                                    />
                                </div>
                        </div>
                    </Sider>
                    <Content className='mh-100' style={styles.contentWrapper}>
                        <Outlet 
                            context={
                                [
                                    outletProps
                                ]
                            }
                        />
                        <div id="hidden-el" style={styles.hiddenEl}></div>
                        <div id="hidden-el-course" style={styles.hiddenEl}></div>
                    </Content>
                </Layout>
            </Layout> */}
    </ConfigProvider>
  );
};

export default LearningLibraryPages;
