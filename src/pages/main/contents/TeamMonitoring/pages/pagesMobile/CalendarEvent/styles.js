import {
  whiteColor,
  teamMonitoringText,
  iconCheckColor,
  colorAlertRedDark,
  borderShowTeam,
  closeIconBackground,
  backgroundBorderShowTeam,
  ColorPrimary,
  ColorSecondary,
  colorTextTitle,
  colorTextDesc,
} from "../../../../../../../config/constant/color/index";

const styles = {
  cardStyle: (isMobileVersion) => ({
    width: "100%",
    // height: "100%",
    borderRadius: isMobileVersion ? 0 : "8px",
    marginBottom: isMobileVersion ? 0 : "70px",
  }),
  bodyStyle: {
    padding: "12px",
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  wrapperClosed: (isMobileVersion) => ({
    padding: isMobileVersion ? "4px 9px" : "5px 10px",
    background: closeIconBackground,
    borderRadius: "50%",
    border: "none",
  }),
  closeIcon: {
    color: colorTextDesc,
    fontSize: "14px",
  },
  borderradius24: {
    borderRadius: "24px",
  },
  borderradius12: {
    borderRadius: "12px",
  },
  modalContentWrapper: {
    maxHeight: "calc(100vh - 185px)",
    overflowY: "auto",
    overflowX: "hidden",
    paddingRight: "40px",
  },
  isiWrapper: {
    margin: "20px 0",
  },
  spanDetail: {
    fontSize: "16px",
    fontWeight: "500",
  },
  spanMemberConfirmed: {
    fontSize: "16px",
    fontWeight: "500",
    color: iconCheckColor,
  },
  spanMemberNotConfirmed: {
    fontSize: "16px",
    fontWeight: "500",
    color: ColorPrimary,
  },
  spanMemberDeclined: {
    fontSize: "16px",
    fontWeight: "500",
    color: colorAlertRedDark,
  },
  skeletonContent: {
    maxHeight: "calc(100vh - 185px)",
    overflowY: "auto",
    overflowX: "hidden",
  },
  isiSkeletonWrapper: {
    margin: "20px 0",
  },
  skelDetailSpan: {
    fontSize: "16px",
    fontWeight: "bold",
  },
  skelMemberSpan: {
    fontSize: "16px",
    fontWeight: "bold",
  },
  listStyleNone: {
    listStyleType: "none",
  },
  wrapperOut: {
    maxHeight: "calc(100vh - 225px)",
    overflowY: "auto",
    overflowX: "hidden",
    paddingRight: 32,
  },
  descWrap: (isMobileVersion) => ({
    marginBottom: 23,
    fontSize: 14,
    color: isMobileVersion ? colorTextDesc : "#000",
  }),
  marginBottom31: {
    marginBottom: 31,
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
  marginBottom20: {
    marginBottom: 20,
  },
};

export default styles;
