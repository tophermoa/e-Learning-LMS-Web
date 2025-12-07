import React, { useState, useEffect } from "react";
import { ConfigProvider, Image, Radio, Tabs } from "antd";
import { useOutletContext, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setIsCollectionCL } from "../../../../redux/features/main/searchSlice";
import Library from "./tabcontents/Library/index";
import Collection from "./tabcontents/Collection/index";

import useActions from "./hooks/useActions";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";
import {
  ColorPrimary,
  colorTextTitleMobile,
} from "../../../../config/constant/color/index";
import { Loader } from "../../../../components/Loader";

const ContentLibrary = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const radioData = [
    {
      key: 1,
      text: t("feature.feature_cl.main_collection_card.all"),
      id: "radio-btn-all-collection-content-library",
      value: "allcl",
    },
    {
      key: 2,
      text: t("feature.feature_cl.main_collection_card.program"),
      id: "radio-btn-program-collection-content-library",
      value: "programcl",
    },
    {
      key: 3,
      text: t("feature.feature_cl.main_collection_card.course"),
      id: "radio-btn-course-collection-content-library",
      value: "coursecl",
    },
    {
      key: 4,
      text: t("feature.feature_cl.main_collection_card.module"),
      id: "radio-btn-module-collection-content-library",
      value: "modulecl",
    },
  ];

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

  const { loadingContentLibrary, setLoadingContentLibrary } = useActions();

  const [hideRadio, setHideRadio] = useState(true);
  const [filter, setFilter] = useState("allcl");
  const [activeTab, setActiveTab] = useState("");
  const [dataFilterAllLength, setDataFilterAllLength] = useState(null);
  const [renderPageSearch, setRenderPageSearch] = useState(false);
  const [loadingRender, setLoadingRender] = useState(false);

  const location = useLocation();
  const locPathname = location.pathname;
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.has("search");

  useEffect(() => {
    if (searchQuery) {
      setRenderPageSearch(true);
    } else {
      setRenderPageSearch(false);
    }
    setLoadingRender(true);
    const timer = setTimeout(() => {
      setLoadingRender(false);
    }, 1000);
    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  useEffect(() => {
    if (isMobileVersion) {
      if (activeTab === "collection" || location?.state?.tab === "collection") {
        onChangeTab("collection");
      } else {
        onChangeTab("contentlibrary");
      }
    }
  }, [activeTab, location]);

  useEffect(() => {
    if (!isMobileVersion) {
      setActiveTab("contentlibrary");
    }
  }, []);

  const itemsTab = [
    {
      key: "contentlibrary",
      label: (
        <span name="tab-content-library-content-library">
          {t("feature.feature_cl.tab_header.content_library")}
        </span>
      ),
      children: (
        <Library
          flagChangeTab={activeTab}
          isMobileVersion={isMobileVersion}
          mainState={mainState}
        />
      ),
    },
    {
      key: "collection",
      label: (
        <span name="tab-collection-content-library">
          {t("feature.feature_cl.tab_header.collection")}
        </span>
      ),
      children: (
        <>
          {isMobileVersion && (
            <div
              style={{
                ...styles.radioButtonFilterMobile,
                display: !hideRadio ? "flex" : "none",
              }}
            >
              <Radio.Group
                className={
                  "radio-button-filter-collection-content-library-mobile"
                }
                value={filter}
                defaultValue="allcl"
                buttonStyle="outline"
                size="middle"
                onChange={(e) => {
                  setFilter(e.target.value);
                }}
              >
                {radioData.map((item, index) => (
                  <Radio.Button
                    key={index}
                    value={item.value}
                    style={styles.radioButtonMobile}
                  >
                    <span id={item.id} style={styles.radioButtonLabelMobile}>
                      {item.text}
                    </span>
                  </Radio.Button>
                ))}
              </Radio.Group>
            </div>
          )}
          <Collection
            setFilter={setFilter}
            setDataFilterAllLength={setDataFilterAllLength}
            flagChangeTab={activeTab}
            filter={filter}
            mainState={mainState}
            isMobileVersion={isMobileVersion}
          />
        </>
      ),
    },
  ];

  const onChangeTab = (key) => {
    //remove tab state from url
    if (isMobileVersion) {
      location.state = null;
    }

    setFilter("allcl");
    setActiveTab(key);
    if (key === "collection") {
      dispatch(setIsCollectionCL(true));
    } else {
      dispatch(setIsCollectionCL(false));
    }
    if (key === "collection" && dataFilterAllLength > 0) {
      setHideRadio(false);
    } else {
      setHideRadio(true);
    }
  };

  useEffect(() => {
    if (filter === "allcl" && dataFilterAllLength !== -1) {
      if (dataFilterAllLength > 0) {
        setHideRadio(false);
      } else {
        setHideRadio(true);
      }
    }
  }, [dataFilterAllLength]);

  return (
    <div
      style={
        isMobileVersion ? styles.contentWrapperMobile : styles.contentWrapper
      }
    >
      <ConfigProvider
        theme={{
          components: {
            Tabs: {
              titleFontSize: isMobileVersion ? 14 : 22,
              inkBarColor: ColorPrimary,
              itemSelectedColor: ColorPrimary,
              itemHoverColor: ColorPrimary,
              itemActiveColor: ColorPrimary,
              horizontalMargin: 0,
              itemColor: isMobileVersion ? colorTextTitleMobile : "#000000",
            },
            Radio: {
              buttonCheckedBg: ColorPrimary,
              radioSize: 24,
              buttonColor: ColorPrimary,
            },
          },
          token: {
            fontFamily: "Roboto",
          },
        }}
      >
        {renderPageSearch ? (
          loadingRender && <Loader />
        ) : (
          <>
            <Tabs
              className={
                isMobileVersion
                  ? "tabs-content-library-mobile"
                  : "tabs-content-library"
              }
              defaultActiveKey={isMobileVersion ? activeTab : "contentlibrary"}
              items={itemsTab}
              onChange={onChangeTab}
              activeKey={activeTab}
            />

            {/* radion button filter absolute */}
            {!isMobileVersion && (
              <div
                style={{
                  fontWeight: "500",
                  position: "absolute",
                  top: 20,
                  right: 40,
                  height: 32,
                  alignItems: "center",
                  display: !hideRadio ? "flex" : "none",
                }}
              >
                <span style={styles.radioSpanFilter}>
                  {t("feature.feature_cl.main_collection_card.filter")}
                </span>
                <Radio.Group
                  className="radio-button-filter-collection-content-library"
                  value={filter}
                  defaultValue="allcl"
                  buttonStyle="outline"
                  size="middle"
                  onChange={(e) => {
                    setFilter(e.target.value);
                  }}
                >
                  {radioData.map((item, index) => (
                    <Radio.Button
                      key={item.key}
                      value={item.value}
                      style={styles.radioButton}
                    >
                      <span id={item.id}>{item.text}</span>
                    </Radio.Button>
                  ))}
                </Radio.Group>
              </div>
            )}
          </>
        )}
      </ConfigProvider>
    </div>
  );
};

export default ContentLibrary;
