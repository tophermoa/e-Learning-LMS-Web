// color config
import {
  colorTextDesc,
  colorTextTitle,
  textTitleMyLearningJourney,
  backgroundCard,
  ColorPrimary,
  textDescMyLearningJourney,
  badgeDaysLeftBackground,
  badgeNewBackground,
  colorTextTitleMobile,
} from "../../../../../../config/constant/color/index";

const styles = {
  contentWrapper: {
    padding: "20px 40px",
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
  imageThumbnailMobileProgram: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  spaceTextMobile: {
    width: "100%",
    padding: "10px 12px",
    height: "100%",
    justifyContent: "space-between",
    gap: "18px",
  },
  titleProgramWrapperMobile: {
    height: "31px",
    fontSize: "14px",
    fontWeight: "500",
    color: textTitleMyLearningJourney,
    textAlign: "left",
    marginBottom: "5px",
    lineHeight: "15px",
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
    lineHeight: "16px",
    color: textDescMyLearningJourney,
    textAlign: "left",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%",
  },
  rowCoursesnPercentMobile: {
    marginBottom: 0,
  },
  wrapperStyleMobile: {
    margin: "0px",
    backgroundColor: "rgb(255, 255, 255)",
    lineHeight: "normal",
    width: "100%",
  },
  rowHeader: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  rowImageStyleMobile: {
    width: "100%",
    height: "160px",
  },
  imageThumbnailMobile: {
    objectFit: "cover",
    height: "100%",
  },
  divRightStyleMobile: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    padding: "20px 18px",
  },
  pProgramStyleMobile: {
    fontSize: "10px",
    marginBottom: "6px",
    fontWeight: "400",
    color: colorTextDesc,
    textAlign: "left",
    fontFamily: "Roboto",
  },
  titleJourneyDescStyleMobile: {
    fontSize: "18px",
    fontWeight: "500",
    color: colorTextTitleMobile,
    lineHeight: "15px",
    textAlign: "left",
    lineHeight: "normal",
  },
  rowBottomSecondStyleMobile: {
    display: "flex",
    alignItems: "flex-end",
  },
  dividerStyle: {
    margin: "20px 0",
  },
  journeyDescMobile: {
    textAlign: "left",
    lineHeight: "22px",
    whiteSpace: "pre-wrap",
    fontSize: "14px",
    fontWeight: "400",
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    color: colorTextDesc,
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
  wrapper: {
    padding: "20px 52px 20px 40px",
  },
  wrapperMobile: {
    padding: "0",
  },
  wrapperListProgramMobile: {
    padding: "18px",
  },
  academyWrap: {
    height: "100%",
    justifyContent: "flex-start",
    display: "flex",
    lineHeight: "normal",
    flexDirection: "column",
    alignItems: "flex-start",
    textAlign: "left",
  },
  titleAcademyWrap: {
    fontSize: "12px",
    color: colorTextDesc,
    marginBottom: "11px",
  },
  skel1: {
    marginBottom: "0",
    minWidth: "100px",
  },
  academyTitleContent: {
    fontSize: "22px",
    fontWeight: "500",
    color: colorTextTitle,
    marginBottom: "11px",
    width: "100%",
  },
  skel2: {
    marginBottom: "0",
    minWidth: "300px",
  },
  academyDescContent: {
    fontSize: "14px",
    color: colorTextDesc,
    width: "100%",
    lineHeight: "1.43",
    whiteSpace: "pre-wrap",
  },
  textalignright: {
    textAlign: "right",
  },
  skel3: {
    width: "174px",
    height: "119px",
    borderRadius: "8px",
  },
  imgThumbnail: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  bodyStyleCard: {
    padding: 0,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  borderRadius0: {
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
};

export default styles;
