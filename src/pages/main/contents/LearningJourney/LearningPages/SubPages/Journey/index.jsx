import React, { useEffect, useState } from "react";
import { Image, Skeleton } from "antd";
import { WarningFilled } from "@ant-design/icons";
import { useOutletContext, useLocation } from "react-router-dom";

import useActions from "./hooks/useActions";
import ProgramDesc from "../../../../../../../components/ProgramDesc";

import defaultImage from "../../../../../../../assets/images/png/general/img_thumb_default.png";

// color config
import { colorAlertOverdueJourney } from "../../../../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

// import useBreakpoint from "?antd/lib/grid/hooks/useBreakpoint";
import ModalDetailJourneyMobile from "./modal/ModalDetailJourneyMobile";

const Journey = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();

  const [outletProps] = useOutletContext();
  const [journeyDesc, setJourneyDesc] = useState("");
  const { journey, loadingLP, journeyDaysLeft, allJourneyData, mainState } =
    outletProps;

  const { currJourneyData, loadingJourney } = useActions(
    loadingLP,
    allJourneyData,
    journey.id,
  );

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const hasParamFrom = queryParams.has("from");
  const hasParamSrc = queryParams.has("src");
  const pageFrom = hasParamFrom ? queryParams.get("from") : null;
  const valueSrc = hasParamSrc ? queryParams.get("src") : null;

  const getPageFrom = localStorage.getItem("pageBack")
    ? JSON.parse(localStorage.getItem("pageBack"))
    : null;

  const convertEnter = (desc) => {
    const replacer = desc.replace(/(?:\r\n|\r|\n)/g, "\n");

    setJourneyDesc(replacer);
  };

  useEffect(() => {
    if (loadingLP === false) convertEnter(journey.description);
  }, [loadingLP]);

  // const screens = useBreakpoint();
  // const isMobileVersion = screens.xs;

  const [isOpenModalDetailJourney, _setOpenModalDetailJourney] =
    useState(false);

  const setOpenModalDetailJourney = () => {
    _setOpenModalDetailJourney(!isOpenModalDetailJourney);
  };

  useEffect(() => {
    if (isOpenModalDetailJourney) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpenModalDetailJourney]);

  const propsJourney = {
    ...journey,
    journeyDaysLeft: journeyDaysLeft,
    currJourneyData: currJourneyData,
  };

  return (
    <>
      <ProgramDesc
        loading={loadingJourney}
        wraperStyle={
          isMobileVersion ? styles.wrapperStyleMobile : styles.wrapperStyle
        }
        rowImageStyle={
          isMobileVersion ? styles.rowImageStyleMobile : styles.rowImageStyle
        }
        // thumbnail={
        //   <Image
        //     width={isMobileVersion ? "100%" : 165}
        //     height={isMobileVersion ? 160 : 113}
        //     style={
        //       isMobileVersion
        //         ? styles.imageThumbnailMobile
        //         : styles.imageThumbnail
        //     }
        //     src={journey.thumbnail}
        //     preview={false}
        //     fallback={defaultImage}
        //     alt={
        //       isMobileVersion ? "Program Thumbnail Mobile" : "Program Thumbnail"
        //     }
        //   />
        // }
        thumbnail={journey.thumbnail}
        divRightStyle={
          isMobileVersion ? styles.divRightStyleMobile : styles.divRightStyle
        }
        pProgramStyle={
          isMobileVersion ? styles.pProgramStyleMobile : styles.pProgramStyle
        }
        titleJourneyDescStyle={
          isMobileVersion
            ? styles.titleJourneyDescStyleMobile
            : styles.titleJourneyDescStyle
        }
        journeyName={journey.name}
        rowBottomFirstStyle={null}
        rowBottomSecondStyle={
          isMobileVersion
            ? styles.rowBottomSecondStyleMobile
            : styles.rowBottomSecondStyle
        }
        pointImageWidth={16}
        totalPoint={
          parseInt(journey.point) == 0 ? (
            <span
              style={
                isMobileVersion ? styles.spanPointMobile : styles.spanPoint
              }
            >
              {journey.point}{" "}
              {t("feature.feature_mylj.main_content.point_earned")}
            </span>
          ) : (
            <span
              style={
                isMobileVersion ? styles.spanPointMobile : styles.spanPoint
              }
            >
              {journey.point}{" "}
              {t("feature.feature_mylj.main_content.points_earned")}
            </span>
          )
        }
        totalCourses={null}
        dividerStyle={styles.dividerStyle}
        desc={
          journey.description != " " ? (
            <div
              style={
                isMobileVersion ? styles.journeyDescMobile : styles.journeyDesc
              }
            >
              {journeyDesc}
            </div>
          ) : (
            " "
          )
        }
        overDue={
          <div
            style={{
              backgroundColor: colorAlertOverdueJourney,
              borderRadius: "6px",
              padding: isMobileVersion ? "2px 4px" : "6px 8px",
              width: "fit-content",
              display:
                journeyDaysLeft !== null &&
                currJourneyData !== null &&
                currJourneyData !== undefined &&
                currJourneyData.is_completed !== 1
                  ? "block"
                  : "none",
            }}
          >
            <WarningFilled style={styles.warningIcon} />
            <span style={styles.deadlineStyle}>
              {journeyDaysLeft > 0 ? (
                journeyDaysLeft < 2 ? (
                  <>{journeyDaysLeft} Day left</>
                ) : (
                  <>
                    {journeyDaysLeft}{" "}
                    {t("feature.feature_mylj.main_content.days_left_program")}
                  </>
                )
              ) : (
                <>{t("feature.feature_mylj.anchor.overdue")}</>
              )}
            </span>
          </div>
        }
        setOpenModalDetailJourney={setOpenModalDetailJourney}
        isMobileVersion={isMobileVersion}
        mainState={mainState}
        pageBack={
          getPageFrom
            ? getPageFrom
            : pageFrom
            ? `/my-learning-journey?search=${valueSrc}`
            : `/my-learning-journey`
        }
      />
      <ModalDetailJourneyMobile
        isOpen={isOpenModalDetailJourney}
        onClose={setOpenModalDetailJourney}
        data={propsJourney}
      />
    </>
  );
};

export default Journey;
