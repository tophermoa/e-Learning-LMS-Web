// color config
import {
  ColorPrimary,
  ColorSecondary,
  colorTextDesc,
  colorTextTitle,
  textTitleDesc,
  textTitleHome,
} from "../../../../../../../../../../../config/constant/color/index";

const styles = {
  rowSwiperChildComp: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    width: "100%",
  },
  prevButtonCourse: {
    color: ColorPrimary,
    background: ColorSecondary,
    borderRadius: "8px",
    border: "1px solid " + ColorPrimary,
    width: "30px",
    height: "30px",
    display: "flex",
    justifyContent: "center",
    zIndex: 5,
    cursor: "pointer",
  },
  nextButtonCourse: {
    color: ColorPrimary,
    background: ColorSecondary,
    borderRadius: "8px",
    border: "1px solid " + ColorPrimary,
    width: "30px",
    height: "30px",
    display: "flex",
    justifyContent: "center",
    zIndex: 5,
    cursor: "pointer",
  },
  spaceSwiperChildComp: {
    height: "221px",
  },
  newProgramsWrapper: {
    display: "flex",
    flexDirection: "column",
  },
  thumbnailWrapper: {
    width: "100%",
    height: "114px",
    borderRadius: "8px",
  },
  imgThumbnail: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  titleProgramWrapper: {
    height: "100%",
    fontSize: "14px",
    fontWeight: "500",
    color: textTitleHome,
    textAlign: "left",
    marginTop: "10px",
  },
  titleProgramWrapperMobile: {
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    color: colorTextTitle,
    textAlign: "left",
    lineHeight: "16px",
  },
  titleProgram: {
    fontSize: 14,
    fontWeight: 500,
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  breakDots: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  availableStyle: {
    fontSize: "12px",
    color: textTitleDesc,
    textAlign: "left",
    marginTop: "4px",
  },
  buttonStart: {
    border: "none",
    borderRadius: "6px",
    fontSize: "12px",
    height: "29px",
  },
  cardStyle: {
    width: "100%",
  },
  cardBodyStyle: {
    padding: 0,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  rowWrapperHead: {
    lineHeight: "normal",
    padding: "20px 20px 0 20px",
  },
  colWrapperTitleHead: {
    display: "flex",
    textAlign: "left",
    alignContent: "center",
    alignItems: "center",
  },
  textTitleHead: {
    fontSize: "22px",
    fontWeight: "500",
  },
  wrapperButtonArrow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  membersCompleteImg: {
    width: "16px",
    marginRight: "3px",
  },
  membersCompleteWord: {
    fontSize: "12px",
    color: colorTextDesc,
    lineHeight: "normal",
  },
};

export default styles;
