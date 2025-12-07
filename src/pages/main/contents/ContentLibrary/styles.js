// color config
import {
  textTitleMyLearningJourney,
  ColorPrimary,
} from "../../../../config/constant/color/index";

const styles = {
  contentWrapper: {
    padding: "20px 0 0 40px",
    position: "relative",
  },
  contentWrapperMobile: {
    padding: "0px",
    position: "relative",
  },
  rowHomeTitle: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  radioSpanFilter: {
    marginRight: "17px",
    color: textTitleMyLearningJourney,
  },
  radioButtonFilter: {
    fontWeight: "500",
    position: "absolute",
    top: "20px",
    right: "40px",
    height: "32px",
    alignItems: "center",
  },
  radioButtonFilterMobile: {
    fontWeight: "500",
    height: "27px",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
    padding: "0 18px",
    margin: "18px 0",
  },
  radioButton: {
    textAlign: "center",
    minWidth: "92px",
    borderColor: ColorPrimary,
    marginLeft: "10px",
    borderRadius: "50px",
  },
  radioButtonMobile: {
    textAlign: "center",
    borderColor: ColorPrimary,
    borderRadius: "50px",
    height: "27px",
    fontSize: "12px",
    width: "-webkit-fill-available",
  },
  radioButtonLabelMobile: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  themeToken: {
    fontFamily: "Roboto",
  },
};

export default styles;
