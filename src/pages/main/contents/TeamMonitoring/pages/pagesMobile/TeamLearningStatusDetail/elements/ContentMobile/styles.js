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
  colorTextList,
} from "../../../../../../../../../config/constant/color/index";

const styles = {
  bodyStyle: {
    padding: "0px 18px 0px 18px",
  },
  marginleft5: {
    marginLeft: "5px",
  },
  width40: {
    width: "40%",
  },
  flexEnd: {
    textAlign: "right",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  marginright10: {
    marginRight: "10px",
  },
  icInfoTeamProfile: {
    color: ColorPrimary,
    fontSize: "24px",
  },
  cardStyle: {
    width: "100%",
    // height: "100%",
    // borderRadius: "8px",
    // marginBottom: "40px",
    border: "none",
    overflowY: "auto",
    height: "calc(100vh - 130px)",
    // boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    // borderRadius: "8px",
    // height: "100%",
  },
  rowStyle: {
    backgroundColor: "#FFF9F6",
    // padding: "21px 18px 20px 18px",
    padding: "0px 18px 20px 18px",
  },
  flexStart: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  inputStyle: {
    color: colorTextList,
    width: "100%",
    borderRadius: 28,
  },
  flexEnd2: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  dpdIcStyle: {
    color: teamMonitoringText,
    pointerEvents: "none",
  },
  closeWrapper: {
    padding: "5px 10px",
    background: closeIconBackground,
    borderRadius: "50%",
    border: "none",
  },
  icClose: {
    color: colorTextDesc,
    fontSize: "14px",
  },
  borderRadius24: {
    borderRadius: "24px",
  },
  titleOngoingWrap: {
    marginBottom: "8px",
  },
  onGoingCount: {
    fontSize: "16px",
    fontWeight: "500",
  },
  dividerStyle: {
    margin: "0 0 10px 0",
  },
  dataModalWrap: (isMobileVersion) => ({
    height: "auto",
    overflowY: "auto",
    maxHeight: isMobileVersion ? "calc(100vh - 255px)" : "calc(100vh - 195px)",
  }),
  programNameStyle: {
    marginLeft: "20px",
    width: "100%",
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
};

export default styles;
