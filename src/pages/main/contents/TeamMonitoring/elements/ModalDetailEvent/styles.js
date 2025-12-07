import {
  iconCheckColor,
  colorAlertRedDark,
  closeIconBackground,
  ColorPrimary,
  colorTextDesc,
  orangeLight,
} from "../../../../../../config/constant/color/index";

const styles = {
  wrapperOut: {
    maxHeight: "calc(100vh - 225px)",
    overflowY: "auto",
    overflowX: "hidden",
    padding: "0 32px 0 18px",
  },
  wrapperClosed: (isMobileVersion) => ({
    padding: isMobileVersion ? "4px 9px" : "5px 10px",
    background: closeIconBackground,
    borderRadius: "50%",
    border: "none",
  }),
  descWrap: (isMobileVersion) => ({
    marginBottom: 23,
    fontSize: 14,
    color: isMobileVersion ? colorTextDesc : "#000",
  }),
  marginBottom31: {
    marginBottom: 31,
  },
  marginBottom20: {
    marginBottom: 20,
  },
  marginBottom11: {
    marginBottom: 11,
  },
  flexAlignCenter: {
    display: "flex",
    alignItems: "flex-start",
    lineHeight: "normal",
  },
  marginRight8FlexAlignCenter: {
    marginRight: 8,
    display: "flex",
    alignItems: "center",
  },
  textDetailInfo: {
    fontSize: 14,
    fontWeight: 500,
    lineHeight: "normal",
    alignItems: "center",
    paddingRight: 16,
  },
  flexAlignCenter: {
    display: "flex",
    alignItems: "flex-start",
    lineHeight: "normal",
  },
  spanMemberConfirmed: {
    fontSize: "16px",
    fontWeight: "500",
    color: iconCheckColor,
  },
  spanMemberNotConfirmed: {
    fontSize: "16px",
    fontWeight: "500",
    color: orangeLight,
  },
  spanMemberDeclined: {
    fontSize: "16px",
    fontWeight: "500",
    color: colorAlertRedDark,
  },
  closeIcon:{
    color:colorTextDesc,
    fontSize:'14px'
  },
};

export default styles;
