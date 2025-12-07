// color config
import {
  textTitleMyLearningJourney,
  ColorPrimary,
  textDescMyLearningJourney,
  badgeDaysLeftBackground,
  badgeNewBackground,
} from "../../../../config/constant/color/index";

const styles = {
  contentWrapper: {
    padding: "20px 40px",
  },
  contentWrapperMobile: {
    padding: "20px 18px",
  },
  rowHeader: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  radioWrapper: {
    fontWeight: "500",
  },
  radioSpanFilter: {
    marginRight: "17px",
    color: textTitleMyLearningJourney,
  },
  radioButton: {
    textAlign: "center",
    minWidth: "92px",
    borderColor: ColorPrimary,
    marginLeft: "10px",
    borderRadius: "50px",
  },
  radioButtonMobile: {
    textAlign: "center",
    width: "max-content",
    borderColor: ColorPrimary,
    borderRadius: "50px",
    fontSize: "12px",
  },
  cardLearningJourney: {
    padding: 0,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  spaceLearningJourney: {
    borderRadius: "0",
  },
  spaceLearningJourneyMobile: {
    borderRadius: "0",
    width: "100%",
    gap: "0px",
  },
  badgeWrapper: {
    width: "100%",
    height: "150px",
  },
  badgeWrapperMobile: {
    width: "100%",
    height: "126px",
  },
  warningIcon: {
    color: "#FFFFFF",
  },
  deadlineBadgeWrapper: {
    zIndex: 1,
    fontWeight: "bold",
    color: "#FFFFFF",
    background: badgeDaysLeftBackground,
    position: "absolute",
    left: 0,
    top: 0,
    fontSize: "12px",
    padding: "8px 10px",
    borderTopLeftRadius: "8px",
    borderBottomRightRadius: "8px",
  },
  deadlineBadgeWrapperMobile: {
    zIndex: 1,
    fontWeight: "bold",
    color: "#FFFFFF",
    background: badgeDaysLeftBackground,
    position: "absolute",
    left: 0,
    top: 0,
    fontSize: "10px",
    padding: "4px 8px",
    borderTopLeftRadius: "8px",
    borderBottomRightRadius: "8px",
  },
  imageThumbnail: {
    objectFit: "cover",
    borderTopLeftRadius: "8px",
    borderTopRightRadius: "8px",
  },
  imageThumbnailMobile: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  newBadgeWrapper: {
    fontWeight: "bold",
    color: "#FFFFFF",
    background: badgeNewBackground,
    position: "absolute",
    right: 0,
    top: 0,
    fontSize: "12px",
    padding: "8px 10px",
    borderTopRightRadius: "8px",
    borderBottomLeftRadius: "8px",
  },
  newBadgeWrapperMobile: {
    fontWeight: "bold",
    color: "#FFFFFF",
    background: badgeNewBackground,
    position: "absolute",
    right: 0,
    top: 0,
    fontSize: "10px",
    padding: "4px 8px",
    borderTopRightRadius: "8px",
    borderBottomLeftRadius: "8px",
  },
  spaceText: {
    width: "100%",
    padding: "10px 14px 14px 14px",
  },
  spaceTextMobile: {
    width: "100%",
    padding: "10px 12px",
  },
  titleProgramWrapper: {
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    color: textTitleMyLearningJourney,
    textAlign: "left",
    width: "88%",
  },
  titleProgram: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  titleProgramMobile: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    lineHeight: "1.4",
    width: "100%",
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
  rowCoursesnPercentMobile: {
    marginBottom: 0,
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
  emptyState: {
    fontWeight: 500,
    color: "#67686D",
    lineHeight: "normal",
  },
  emptyStateMobile: {
    fontWeight: 500,
    color: "#67686D",
    lineHeight: "normal",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "100%",
  },
};

export default styles;
