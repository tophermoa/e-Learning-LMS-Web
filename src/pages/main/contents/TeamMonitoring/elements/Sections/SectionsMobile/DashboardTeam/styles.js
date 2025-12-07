import {
  whiteColor,
  colorTextDesc,
  teamMonitoringText,
  borderShowTeam,
  backgroundBorderShowTeam,
  textUserPhoto,
} from "../../../../../../../../config/constant/color/index";

const styles = {
  wrapperCardOngoing: {
    width: "100%",
    height: "100%",
    borderRadius: "8px",
  },
  bodyStyleCardOngoing: (isMobileVersion) => ({
    height: "100%",
    padding: 0,
    boxShadow: isMobileVersion ? "0px 2px 4px #0000000F": "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: isMobileVersion ? "6px" : "8px",
  }),
  paddingRow: (isMobileVersion) => ({
    padding: isMobileVersion ? 18 : "20px 0 20px 20px",
  }),
  totalOngoing: {
    width: "100%",
    textAlign: "left",
    fontWeight: "500",
    fontSize: "16px",
    marginBottom: "10px",
  },
  rowCardStyle: (isMobileVersion) => ({
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    width: "100%",
    maxWidth: isMobileVersion ? "100%" : "180px",
  }),
  thumbnailWrapper: {
    width: "100%",
    height: "114px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  thumbnailStyle: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  programNameWrapper: {
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    color: teamMonitoringText,
    textAlign: "left",
    marginBottom: "10px",
  },
  programName: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    lineHeight: "normal",
  },
  middleWrapper: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    flexDirection: "row",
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
  btnView: {
    color: whiteColor,
    border: "none",
    borderRadius: "6px",
    fontSize: "12px",
    height: "29px",
  },
  noUser: {
    fontSize: "14px",
    color: colorTextDesc,
  },

  ongoingTeamTitle: {
    alignItems: "center",
    color: "rgba(0, 0, 0, 0.88)",
    fontSize: 16,
    fontWeight: 500,
    textAlign: "left",
    marginBottom: 0,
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
};

export default styles;
