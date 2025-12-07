import {
  whiteColor,
  teamMonitoringText,
  overDueDate,
  borderShowTeam,
  closeIconBackground,
  backgroundBorderShowTeam,
  ColorPrimary,
  ColorSecondary,
  colorTextTitle,
  colorTextDesc,
} from "../../../../../../../../../config/constant/color/index";

const styles = {
  paddingleft8: {
    paddingLeft: "8px",
  },
  colorRed: {
    color: overDueDate,
  },
  cardStyle: {
    width: "100%",
    height: "100%",
    // borderRadius: "8px",
    marginBottom: "40px",
    border: "none",
    overflowY: "auto",
    // height: "calc(100vh - 68px)",
    height: "calc(100vh - 151px)",
  },
  bodyStyle: {
    padding: 18,
    // boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    // borderRadius: "8px",
  },
  marginbottom20: {
    marginBottom: "20px",
  },
  marginbottom20Mobile: {
    padding: "0px 18px 20px 18px",
    backgroundColor: "#FFF9F6",
  },
  paddingMobile: {
    padding: "6px 18px 18px",
    backgroundColor: "#FFF9F6",
  },
  flexCenter: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  flexEnd: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  selectedMember: {
    fontSize: "16px",
    fontWeight: "bold",
    marginRight: "15px",
  },
  btnGenerateEmail: {
    maxWidth: 123,
    height: 36,
    borderRadius: "6px",
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    // marginRight: "auto",
    marginLeft: "0",
    gap: 3,
  },
  marginImg: {
    marginTop: "-3px",
    marginRight: "4px",
  },
  lhnormal: {
    lineHeight: "normal",
  },
  dpdStyle: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  dpdIcon: {
    color: colorTextTitle,
    pointerEvents: "none",
  },

  fullname: {
    fontSize: "14px",
    marginBottom: 6,
    display: "block",
  },
  size12: {
    fontSize: "12px",
  },
  totalOngoing: {
    fontWeight: "bold",
    // color: colorTextDesc,
    color: "#646464",
    fontSize: "12px",
    lineHeight: "12px",
    fontWeight: "400",
  },
  ongoingTitle: {
    marginLeft: "7px",
    color: colorTextDesc,
  },

  ongoingTeamTitle: {
    alignItems: "center",
    color: "rgba(0, 0, 0, 0.88)",
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 0,
    textAlign: "left",
    // padding: "0 18px 12px 18px",
    padding: 0,
    width: "100%",
    backgroundColor: "#FFF9F6",
  },
};

export default styles;
