import {
  whiteColor,
  teamMonitoringText,
  borderShowTeam,
  backgroundBorderShowTeam,
  ColorPrimary,
  ColorSecondary,
  colorTextTitle,
  colorTextDesc,
} from "../../../../../../../../config/constant/color/index";

const styles = {
  cardStyle: {
    width: "100%",
    borderRadius: "8px",
  },
  bodyStyleCard: (isMobileVersion) => ({
    padding: isMobileVersion ? "0 18px" : "20px 0 20px 20px",
    boxShadow: isMobileVersion ? "0px 2px 4px #0000000F": "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: isMobileVersion ? "6px" : "8px",
  }),
  rowStyle: {
    marginBottom: "20px",
    marginRight: "20px",
  },
  colLEStyle: {
    display: "flex",
    alignItems: "center",
  },
  LEWording: {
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
  lineheightNormal: {
    lineHeight: "normal",
  },
  width100: {
    width: "100%",
  },
  flexStart: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  dateRange: {
    marginBottom: 5,
    fontSize: 12,
    fontWeight: "bold",
    color: borderShowTeam,
    padding: "4px 8px",
    background: ColorSecondary,
    borderRadius: 50,
  },
  title: {
    marginBottom: 7,
    fontSize: 14,
    fontWeight: 500,
    color: colorTextTitle,
    lineHeight: 1.2,
  },
  footerListWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  colorFooter: {
    fontSize: 12,
    color: colorTextDesc,
  },
  margin6: {
    marginRight: 6,
    display: "flex",
  },
  margin6flex: {
    marginRight: 6,
    display: "flex",
  },
  wrapperClock: {
    lineHeight: "normal",
    marginRight: 24,
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  wrapperMember: {
    lineHeight: "normal",
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  sizeImgMember: {
    width: 12,
    height: 12,
  },
};

export default styles;
