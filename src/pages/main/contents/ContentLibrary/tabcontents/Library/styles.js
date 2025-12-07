// color config
import {
  textTitleMyLearningJourney,
  colorTextDesc,
  ColorPrimary,
  textDescMyLearningJourney,
  badgeDaysLeftBackground,
  badgeNewBackground,
  backgroundCard,
} from "../../../../../../config/constant/color/index";

const styles = {
  allWrapper: {
    padding: "20px 0",
    height: "auto",
    maxHeight: "calc(100vh - 140px)",
    overflowY: "auto",
  },
  allWrapperMobile: {
    padding: "18px",
    height: "auto",
    maxHeight: "calc(100vh - 120px)",
    overflowY: "auto",
  },
  gapFlex: {
    gap: "32px 20px",
  },
  gapFlexMobile: {
    gap: "18px",
  },
  bodyStyle: {
    padding: 0,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  spaceContentLibraryMobile: {
    borderRadius: "0",
    width: "100%",
    gap: "0px",
  },
  badgeWrapperMobile: {
    width: "100%",
    height: "126px",
  },
  imageThumbnailMobile: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  spaceTextMobile: {
    width: "100%",
    padding: "10px 12px",
    // height: "100%",
    height: "144px",
    justifyContent: "space-between",
    // gap: "18px",
    display: "flex",
  },
  titleProgramMobile: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    lineHeight: "normal",
    width: "100%",
  },
  programDescriptionMobile: {
    fontSize: "12px",
    height: "30px",
    lineHeight: "normal",
    color: textDescMyLearningJourney,
    textAlign: "left",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
  },
  rowCoursesnPercentMobile: {
    marginBottom: 0,
  },
  borderradius0: {
    borderRadius: "0",
  },
  spaceStyle: {
    width: "100%",
    padding: "10px 14px 14px 14px",
  },
  btnEnter: {
    background: ColorPrimary,
    color: backgroundCard,
    borderColor: ColorPrimary,
    borderRadius: "8px",
    fontSize: "12px",
    height: "29px",
    fontWeight: "500",
  },
  noContent: {
    fontWeight: 500,
    color: colorTextDesc,
  },
  noContentMobile: {
    fontSize: "14px",
    fontWeight: 500,
    color: colorTextDesc,
  },
  contentWrapper: {
    padding: "20px 40px",
  },
  rowHeader: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  cardLearningJourney: {
    padding: 0,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  spaceLearningJourney: {
    borderRadius: "0",
  },
  badgeWrapper: {
    width: "100%",
    height: "150px",
  },
  warningIcon: {
    color: backgroundCard,
  },
  deadlineBadgeWrapper: {
    zIndex: 1,
    fontWeight: "bold",
    color: backgroundCard,
    background: badgeDaysLeftBackground,
    position: "absolute",
    left: 0,
    top: 0,
    fontSize: "12px",
    padding: "8px 10px",
    borderTopLeftRadius: "8px",
    borderBottomRightRadius: "8px",
  },
  imageThumbnail: {
    objectFit: "cover",
    borderTopLeftRadius: "8px",
    borderTopRightRadius: "8px",
  },
  newBadgeWrapper: {
    fontWeight: "bold",
    color: backgroundCard,
    background: badgeNewBackground,
    position: "absolute",
    right: 0,
    top: 0,
    fontSize: "12px",
    padding: "8px 10px",
    borderTopRightRadius: "8px",
    borderBottomLeftRadius: "8px",
  },
  spaceText: {
    width: "100%",
    padding: "10px 14px 14px 14px",
  },
  titleProgramWrapper: {
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    color: textTitleMyLearningJourney,
    textAlign: "left",
  },
  titleProgramWrapperMobile: {
    height: "31px",
    fontSize: "14px",
    fontWeight: "500",
    color: textTitleMyLearningJourney,
    textAlign: "left",
    marginBottom: "5px",
  },
  titleProgram: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  programDescription: {
    fontSize: "12px",
    height: "32px",
    lineHeight: "1.4",
    color: textDescMyLearningJourney,
    textAlign: "left",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "200px",
  },
  rowCoursesnPercent: {
    marginBottom: "10px",
  },
  coursesWrapper: {
    display: "flex",
    alignItems: "baseline",
  },
  coursesAmount: {
    marginLeft: "5px",
    fontSize: "12px",
    fontWeight: "500",
    color: textTitleMyLearningJourney,
  },
  percentAmountWrapper: {
    display: "flex",
    fontWeight: "500",
    alignItems: "flex-end",
    justifyContent: "flex-end",
    fontSize: "12px",
  },
};

export default styles;
