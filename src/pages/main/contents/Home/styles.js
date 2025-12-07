import loader from "../../../../assets/images/svgs/ic_loader_lazyload.svg";
// color config
import {
  textTitleHome,
  ColorPrimary,
  cardBackground,
} from "../../../../config/constant/color/index";

const styles = {
  homeTitle: {
    color: ColorPrimary,
  },
  themeToken: {
    fontFamily: "Roboto",
    colorText: textTitleHome,
    colorBgContainer: cardBackground,
    borderRadiusLG: 8,
  },
  themeTokenMobile: {
    fontFamily: "Roboto",
    colorText: textTitleHome,
    colorBgContainer: cardBackground,
  },
  themeComponentsCarousel: {
    dotActiveWidth: 12,
    dotHeight: 12,
    dotWidth: 12,
  },
  themeComponentsProgress: {
    remainingColor: "#E5E5E6",
  },
  rowHomeTitle: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  rowWrapperOneColNull: {
    height: "500px",
  },
  rowWrapperOneColNotNull: {
    height: "unset",
    backgroundImage: "unset",
  },
  colBanner: {
    height: "fit-content",
    lineHeight: "normal",
  },
  homeWrapper: {
    padding: "20px 40px",
  },
  homeWrapperMobile: {
    padding: "0px",
  },
  cardWrapperMobile: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // height: "56px",
    flexWrap: "nowrap",
    gap: "3%",
  },
  cardBodyMobile: {
    boxShadow: "0px 2px 4px 0px #0000000F",
    borderRadius: "8px",
    padding: "12px",
    backgroundColor: "#FFFFFF",
    marginBottom: "20px",
    height: "100%",
  },
  cardContentMobile: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "left",
    alignItems: "center",
    gap: "6px",
    height: "100%",
  },
};

export default styles;
