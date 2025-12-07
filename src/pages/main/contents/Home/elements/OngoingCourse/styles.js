// color config
import {
  textTitleHome,
  ColorPrimary,
  ColorSecondary,
  textTitleDesc,
  colorTextTitle,
} from "../../../../../../config/constant/color/index";

const styles = {
  rowSwiperChildComp: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    width: "100%",
  },
  wrapperImageThumbnail: {
    width: "100%",
    height: "114px",
    borderRadius: "8px",
  },
  imageThumbnail: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  wrapTitleCourse: {
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    color: textTitleHome,
    textAlign: "left",
  },
  wrapTitleCourseMobile: {
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    color: colorTextTitle,
    textAlign: "left",
    lineHeight: "normal",
  },
  titleCourse: {
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  titleProgram: {
    fontSize: "12px",
    color: textTitleDesc,
    textAlign: "left",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "166px",
  },
  titleProgramMobile: {
    fontSize: "12px",
    color: textTitleDesc,
    textAlign: "left",
    fontWeight: "400",
    lineHeight: "normal",
  },
  buttonContinue: {
    color: "#FFFFFF",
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
  rowTitleCard: {
    lineHeight: "normal",
    padding: "20px 20px 0 20px",
  },
  colTitleCard: {
    display: "flex",
    textAlign: "left",
    alignContent: "center",
    alignItems: "center",
  },
  titleOngoingCourse: {
    fontSize: "22px",
    fontWeight: "500",
  },
  rowButtonArrow: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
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
};

export default styles;
