import {
  borderShowTeam,
  ColorSecondary,
  colorTextDesc,
  colorTextTitle,
} from "../../../../../../config/constant/color/index";

const styles = {
  flexStart: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  dateRange: {
    marginBottom: 6,
    fontSize: 12,
    fontWeight: "bold",
    color: borderShowTeam,
    padding: "4px 8px",
    background: ColorSecondary,
    borderRadius: 50,
  },
  title: {
    marginBottom: 9,
    fontSize: 14,
    fontWeight: 500,
    color: colorTextTitle,
    lineHeight: "16px",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  footerListWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  wrapperClock: {
    lineHeight: "normal",
    marginRight: 24,
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  margin6: {
    marginRight: 6,
    display: "flex",
  },
  margin6flex: {
    marginRight: 6,
    display: "flex",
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
  colorFooter: {
    fontSize: 12,
    color: colorTextDesc,
  },
};

export default styles;
