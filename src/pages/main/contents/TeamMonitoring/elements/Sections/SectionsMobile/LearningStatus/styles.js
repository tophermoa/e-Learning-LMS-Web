import {
  whiteColor,
  teamMonitoringText,
  borderShowTeam,
  backgroundBorderShowTeam,
  ColorPrimary,
  ColorSecondary,
  colorTextTitle,
  colorTextDesc,
  closeIconBackground,
} from "../../../../../../../../config/constant/color/index";

const styles = {
  cardStyle: {
    width: "100%",
    borderRadius: "8px",
  },
  bodyStyle: (isMobileVersion) => ({
    padding: isMobileVersion ? "0 18px" : "20px 0 20px 20px",
    boxShadow: isMobileVersion ? "0px 2px 4px #0000000F": "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: isMobileVersion ? "6px" : "8px",
  }),
  rowStyle: {
    marginBottom: "20px",
    marginRight: "20px",
  },
  col14: {
    display: "flex",
    alignItems: "center",
  },
  sizeLS: {
    fontWeight: "500",
    fontSize: "16px",
  },
  btnShow: {
    border: "1px solid " + borderShowTeam,
    borderRadius: "6px",
    backgroundColor: ColorSecondary,
    color: borderShowTeam,
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    marginRight: "0",
    marginLeft: "auto",
  },
  btnShowNoBorder: {
    border: "none",
    borderRadius: "6px",
    backgroundColor: "transparent",
    color: borderShowTeam,
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    marginRight: "0",
    marginLeft: "auto",
    outlined: "none",
    boxShadow: "none",
  },
  lhnormal: {
    lineHeight: "normal",
  },
  fullname: {
    fontSize: "14px",
    fontWeight: "500",
  },
  size14: {
    fontSize: "14px",
  },
  totalOngoing: {
    fontWeight: "bold",
    color: colorTextDesc,
  },
  ongoingTitle: {
    marginLeft: "7px",
    color: colorTextDesc,
  },

  ongoingTeamTitle: (isMobileVersion) => ({
    alignItems: "center",
    color: "rgba(0, 0, 0, 0.88)",
    fontSize: isMobileVersion ? 16 : 22,
    fontWeight: 500,
    marginBottom: 0,
    textAlign: "left",
  }),

  closeWrapper: (isMobileVersion) => ({
    padding: isMobileVersion ? "4px 9px" : "5px 10px",
    background: closeIconBackground,
    borderRadius: "50%",
    border: "none",
  }),
  icClose: {
    color: colorTextDesc,
    fontSize: "14px",
  },
  borderRadius24: {
    borderRadius: "24px",
  },
  titleOngoingWrap: (isMobileVersion) => ({
    marginBottom: "24px",
    padding: isMobileVersion ? "0 18px" : 0,
  }),
  onGoingCount: {
    fontSize: "16px",
    fontWeight: "500",
  },
  dividerStyle: {
    margin: "0 0 10px 0",
  },
  // dataModalWrap: {
  //   height: "auto",
  //   overflowY: "auto",
  //   maxHeight: "calc(100vh - 255px)",
  // },
  dataModalWrap: (isMobileVersion) => ({
    height: "auto",
    overflowY: "auto",
    maxHeight: isMobileVersion ? "calc(100vh - 255px)" : "calc(100vh - 195px)",
    padding: isMobileVersion ? "0 18px" : 0,
  }),
  programNameStyle: (isMobileVersion) => ({
    marginLeft: "20px",
    width: "100%",
    lineHeight: isMobileVersion && "19px",
  }),
};

export default styles;
