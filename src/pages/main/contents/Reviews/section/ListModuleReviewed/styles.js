import {
  ColorPrimary,
  colorTextDesc,
  colorTransparentBackgroundGrey,
  colorTextTitle,
} from "../../../../../../config/constant/color/index";

const getDynamicWidth = () => {
  if (typeof window !== "undefined") {
    const vw = Math.max(
      document.documentElement.clientWidth || 0,
      window.innerWidth || 0,
    );
    const calcWidth = vw * 0.26; // 26vw as before
    const minWidth = vw * 0.35; // 35vw minimum
    return `${Math.max(calcWidth, minWidth)}px`;
  }
  // Fallback for SSR or unknown width
  return "35vw";
};

const styles = {
  bodyStyle: {
    paddingRight: 0,
  },
  wrapper: {
    height: "auto",
    maxHeight: "calc(100vh - 207px)",
    overflowY: "auto",
    paddingRight: 20,
  },
  navlink: {
    display: "block",
    borderBlockEnd: `1px solid ${colorTransparentBackgroundGrey}`,
    // padding: "20px 0",
  },
  navlinkMobile: {
    display: "block",
    padding: "0px",
    width: "100%",
  },
  imgThumb: {
    objectFit: "cover",
    borderRadius: "8px",
  },
  contentWrap: {
    marginLeft: 12,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    lineHeight: "normal",
    gap: 6,
  },
  titleModule: {
    fontSize: 16,
    fontWeight: 500,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "26vw",
    color: colorTextTitle,
  },
  width100: {
    width: "100%",
  },
  textAlignLeft: {
    textAlign: "left",
  },
  thHead: {
    width: "85px",
    color: colorTextDesc,
  },
  thHeadMobile: {
    minWidth: "75px",
    color: colorTextDesc,
    fontSize: 12,
    lineHeight: "14px",
    padding: 0,
  },
  journeyTitle: {
    fontWeight: 500,
    color: colorTextTitle,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "20vw",
  },
  journeyTitleMobile: {
    fontWeight: 500,
    color: "#000000",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: 12,
    lineHeight: "14px",
    maxWidth: "100%",
    padding: 0,
    // width: getDynamicWidth(),
    width: "35vw",
    minWidth: "35vw",
  },
  tdText: {
    fontWeight: 500,
    color: colorTextTitle,
  },
};

export default styles;
