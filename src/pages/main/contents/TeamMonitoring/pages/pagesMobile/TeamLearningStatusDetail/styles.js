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
} from "../../../../../../../config/constant/color/index";

const styles = {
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
    height: "100%",
    borderRadius: "8px",
    marginBottom: "40px",
  },
  bodyStyle: {
    padding: "20px 20px 0 20px",
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
  rowStyle: {
    marginBottom: "20px",
  },
  flexStart: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  inputStyle: {
    color: colorTextList,
    width: 280,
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
    marginBottom: "8px",
    padding: isMobileVersion ? "0 18px" : 0,
  }),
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
    padding: isMobileVersion ? "0 18px" : 0,
  }),
  programNameStyle: (isMobileVersion) => ({
    marginLeft: "20px",
    width: "100%",
    lineHeight: isMobileVersion && "19px",
  }),
};

export default styles;
