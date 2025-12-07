import {
  checkBoxColor,
  whiteColor,
  teamMonitoringText,
  borderShowTeam,
  backgroundBorderShowTeam,
} from "../../../../config/constant/color/index";

const styles = {
  contentWrapper: {
    padding: "0",
    height: "100%",
  },
  rowHomeTitle: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  rowHomeTitleRight: {
    marginBottom: "25px",
    lineHeight: "normal",
  },
  themeToken: {
    fontFamily: "Roboto",
    colorPrimary: checkBoxColor,
  },
  rowHeader: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  memberWrapper: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  countMemberStyle: {
    marginLeft: "6px",
    fontSize: "16px",
    fontWeight: "500",
    color: teamMonitoringText,
  },
  styleButtonShowTeam: {
    border: "1px solid " + borderShowTeam,
    borderRadius: "6px",
    backgroundColor: backgroundBorderShowTeam,
    color: borderShowTeam,
    padding: "6px 15px",
    fontSize: "12px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    marginLeft: "21px",
  },
  lineHeightNormal: {
    lineHeight: "normal",
  },
  visibleHidden: {
    width: "100%",
    visibility: "hidden",
  },
  rightColumnStyle: (isMobileVersion) => ({
    padding: isMobileVersion ? "0px 18px 24px" : "0 16px 20px 35px",
    background: isMobileVersion ? "none" : whiteColor,
  }),
};

export default styles;
