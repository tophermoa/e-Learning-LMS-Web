// color config
import {
  textTitleProfile,
  ColorPrimary,
  colorBackgroundBtnHover,
  colorBackgroundWrapper,
  colorBackgroundPhotoProfileUser,
  colorBackgroundBtnCameraProfile,
  colorIconCameraProfile,
  borderButtonExportProfile,
} from "../../../../../../../../../../../config/constant/color/index";

const styles = {
  contentWrapper: (isMobileVersion) => ({
    background: colorBackgroundWrapper,
    padding: isMobileVersion ? "12px 18px" : "40px",
    borderRadius: isMobileVersion ? 0 : "8px",
    boxShadow: isMobileVersion ? "none" : "3px 0 16px rgba(0, 0, 0, 0.1)",
    lineHeight: "normal",
    textAlign: "left",
  }),
  displayNone: {
    display: "none",
  },
  buttonCamera: {
    position: "absolute",
    right: 0,
    bottom: 0,
    backgroundColor: colorBackgroundBtnCameraProfile,
    opacity: "0.75",
    borderRadius: "50%",
    border: "none",
    width: "28px",
    height: "28px",
  },
  iconCamera: {
    fontSize: "17px",
    color: colorIconCameraProfile,
  },
  specProfile: (isMobileVersion) => ({
    width: isMobileVersion ? "100%" : "auto",
    marginLeft: isMobileVersion ? 0 : "20px",
  }),
  userFullname: (isMobileVersion) => ({
    fontSize: isMobileVersion ? 18 : "22px",
    fontWeight: "500",
    color: isMobileVersion ? ColorPrimary : textTitleProfile,
    marginBottom: isMobileVersion ? 0 : "11px",
  }),
  colRole: {
    marginRight: "20px",
  },
  valuePosition: (isMobileVersion) => ({
    marginTop: isMobileVersion ? 5 : "3px",
    fontWeight: "500",
    color: textTitleProfile,
    fontSize: isMobileVersion ? 12 : 14,
  }),
  heightAuto: {
    height: "auto",
  },
  marginLeftRight: (isMobileVersion) => ({
    margin: isMobileVersion ? 0 : "0 20px",
  }),
  buttonExportStyle: {
    width: "175px",
    borderRadius: "6px",
    // border: '1px solid '+borderButtonExportProfile,
    fontWeight: "500",
    height: "30px",
    fontSize: "12px",
  },
  themeToken: {
    fontFamily: "Roboto",
    colorPrimaryHover: colorBackgroundBtnHover,
    colorPrimaryActive: colorBackgroundBtnHover,
  },
  avatarStyle: {
    backgroundColor: colorBackgroundPhotoProfileUser,
    fontSize: "32px",
    fontWeight: "500",
    cursor: "pointer",
    border: "none",
  },
};

export default styles;
