// color config
import {
  textTitleMyLearningJourney,
  backgroundCard,
  colorTextTitleMobile,
  colorTextDesc,
} from "../../../../../../../../config/constant/color/index";

const styles = {
  wrapperStyle: {
    margin: "19px 42px",
  },
  wrapperStyleMobile: {
    margin: "0px",
  },
  rowImageStyle: {
    width: "165px",
  },
  rowImageStyleMobile: {
    width: "100%",
    height: "160px",
  },
  imageThumbnail: {
    borderRadius: "8px",
    objectFit: "cover",
  },
  imageThumbnailMobile: {
    objectFit: "cover",
    height: "100%",
  },
  divRightStyle: {
    alignSelf: "center",
    flex: 1,
  },
  divRightStyleMobile: {
    alignSelf: "center",
    display: "flex",
    flexDirection: "column",
    width: "100%",
    padding: "20px 18px",
  },
  pProgramStyle: {
    fontSize: "12px",
    marginBottom: "10px",
  },
  pProgramStyleMobile: {
    fontSize: "10px",
    marginBottom: "10px",
    fontWeight: "400",
    color: colorTextDesc,
  },
  titleJourneyDescStyle: {
    fontSize: "22px",
    fontWeight: "500",
    color: textTitleMyLearningJourney,
    marginRight: "8px",
  },
  titleJourneyDescStyleMobile: {
    fontSize: "18px",
    fontWeight: "500",
    color: colorTextTitleMobile,
  },
  rowBottomSecondStyle: {
    marginTop: "10px",
    display: "flex",
    alignItems: "flex-end",
  },
  rowBottomSecondStyleMobile: {
    display: "flex",
    alignItems: "flex-end",
  },
  spanPoint: {
    color: textTitleMyLearningJourney,
    fontWeight: "500",
    margin: "0 5px",
    lineHeight: "normal",
  },
  spanPointMobile: {
    color: textTitleMyLearningJourney,
    fontWeight: "500",
    margin: "0 5px",
    lineHeight: "normal",
    fontSize: "12px",
  },
  dividerStyle: {
    margin: "20px 0",
  },
  journeyDesc: {
    textAlign: "left",
    lineHeight: "1.4",
    whiteSpace: "pre-wrap",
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
  warningIcon: {
    color: backgroundCard,
  },
  deadlineStyle: {
    color: backgroundCard,
    fontWeight: "bold",
    marginLeft: "3px",
    fontSize: "12px",
  },
};

export default styles;
