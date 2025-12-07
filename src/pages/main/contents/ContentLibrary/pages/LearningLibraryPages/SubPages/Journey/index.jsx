import React, { useEffect, useState } from "react";
import { Image, Skeleton } from "antd";
import { WarningFilled } from "@ant-design/icons";
import { useOutletContext, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import useActions from "./hooks/useActions";
import ProgramDesc from "../../../../../../../../components/ProgramDesc";
import ModalConfirm from "../../../../../../../../components/ModalConfirm";

import defaultImage from "../../../../../../../../assets/images/png/general/img_thumb_default.png";

// color config
import { colorAlertOverdueJourney } from "../../../../../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

import ModalDetailJourneyMobile from "../../../../../LearningJourney/LearningPages/SubPages/Journey/modal/ModalDetailJourneyMobile";

const JourneyCL = ({ isMobileVersion }) => {
  const { t, i18n } = useTranslation();
  const journeyIsCollection = useSelector(
    (state) => state.content_library.journeyIsCollection,
  );

  const [outletProps] = useOutletContext();
  const [journeyDesc, setJourneyDesc] = useState("");
  const [isCollection, setIsCollection] = useState(false);
  const [isCollectionLoading, setIsCollectionLoading] = useState(false);
  const [modalRemove, setModalRemove] = useState(false);
  const [isOpenModalDetailJourney, _setOpenModalDetailJourney] =
    useState(false);
  const { journey, loadingLP, allJourneyData, mainState } = outletProps;

  const {
    currJourneyData,
    loadingJourney,
    addJourneyToCollection,
    loadingAdd,
    setLoadingAdd,
    statusAdd,
    deleteCollection,
    loadingDelete,
    setLoadingDelete,
    statusDelete,
  } = useActions(loadingLP, allJourneyData, journey.id);

  const location = useLocation();
  const locPathname = location.pathname;
  const arrPath = locPathname.split("/");
  const idJourneyPath = arrPath[arrPath.length - 1];
  const academyId = arrPath[arrPath.length - 3];

  const convertEnter = (desc) => {
    const replacer = desc.replace(/(?:\r\n|\r|\n)/g, "\n");

    setJourneyDesc(replacer);
  };

  const funcCollection = (flag) => {
    if (flag === "add") {
      addJourneyToCollection(parseInt(idJourneyPath), "journey");
      setIsCollection(!isCollection);
    }
    if (flag === "remove") setModalRemove(true);
  };

  const handleRemove = () => {
    setIsCollectionLoading(true);
    setModalRemove(false);
    setTimeout(() => {
      setIsCollection(!isCollection);
      setIsCollectionLoading(false);
    }, 500);

    deleteCollection(parseInt(idJourneyPath), "journey");
  };

  useEffect(() => {
    if (loadingLP === false) {
      convertEnter(journey.description);
      if (journey.is_collection === 1) {
        setIsCollection(true);
      } else {
        setIsCollection(false);
      }
    }
  }, [loadingLP]);

  useEffect(() => {
    if (journeyIsCollection > -1) {
      if (journeyIsCollection === 1) {
        setIsCollection(true);
      } else {
        setIsCollection(false);
      }
    }
  }, [journeyIsCollection]);

  useEffect(() => {
    if (loadingAdd === false) {
      const successAdd = `${t(
        "feature.feature_cl.collection_action.program_snack",
      )} “${journey.name}” ${t(
        "feature.feature_cl.collection_action.has_been_added",
      )}`;
      const failedAdd = `Error Added status = ` + statusAdd;
      mainState.setMessageSnack(statusAdd === 200 ? successAdd : failedAdd);
      mainState.setOpenedSnack(true);

      setLoadingAdd(true);
    }
  }, [loadingAdd]);

  useEffect(() => {
    if (loadingDelete === false) {
      const successDelete = `${t(
        "feature.feature_cl.collection_action.program_snack",
      )} “${journey.name}” ${t(
        "feature.feature_cl.collection_action.has_been_remove",
      )}`;
      const failedDelete = `Error Added status = ` + statusDelete;
      mainState.setMessageSnack(
        statusDelete === 200 ? successDelete : failedDelete,
      );
      mainState.setOpenedSnack(true);

      setLoadingDelete(true);
    }
  }, [loadingDelete]);

  const propsJourney = {
    ...journey,
    currJourneyData: currJourneyData,
  };

  const setOpenModalDetailJourney = () => {
    _setOpenModalDetailJourney(!isOpenModalDetailJourney);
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
              {t("feature.feature_cl.program_desc.point_earned")}
            </span>
          ) : (
            <span
              style={
                isMobileVersion ? styles.spanPointMobile : styles.spanPoint
              }
            >
              {journey.point}{" "}
              {t("feature.feature_cl.program_desc.points_earned")}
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
              display: "none",
            }}
          ></div>
        }
        flagBtnCollection={true}
        funcCollection={funcCollection}
        isCollection={isCollection}
        setOpenModalDetailJourney={setOpenModalDetailJourney}
        isMobileVersion={isMobileVersion}
        mainState={mainState}
        pageBack={`/content-library/academy/${academyId}`}
        isCollectionLoading={isCollectionLoading}
      />

      <ModalDetailJourneyMobile
        isOpen={isOpenModalDetailJourney}
        onClose={setOpenModalDetailJourney}
        data={propsJourney}
      />

      <ModalConfirm
        isOpen={modalRemove}
        setIsOpen={setModalRemove}
        handleModal={handleRemove}
        message={t(
          "feature.feature_cl.main_collection_card.remove_from_collection_ques",
        )}
      />
    </>
  );
};

export default JourneyCL;
