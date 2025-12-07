// color config
import {
  borderInputForgotPassword,
  borderErrorInputForgotPassword,
  textDescriptionForgotPassword,
  textInputForgotPassword,
  emailTextForgotPassword,
  countDownForgotPassword,
  textTitleForgotPassword,
  ColorPrimary,
  ColorSecondary,
} from "../../../../../config/constant/color/index";

const styles = {
  cardWrapper: {
    width: "fit-content",
    margin: "auto",
    boxShadow: "none",
    borderRadius: "24px",
  },
  titleWrapper: {
    textAlign: "center",
    marginBottom: "20px",
  },
  titleH4: {
    fontWeight: "500",
    fontSize: "22px",
    marginBottom: "10px",
    color: textTitleForgotPassword,
  },
  titleP: {
    color: textDescriptionForgotPassword,
  },
  alertMessage: {
    marginBottom: "20px",
  },
  formItemStyle: {
    marginBottom: "40px",
  },
  colWrapper: {
    marginBottom: "20px",
  },
  buttonStyle: {
    borderRadius: "6px",
    border: "none",
    fontWeight: "500",
  },
  linkStyle: {
    fontWeight: "500",
  },
  allWrapper: {
    margin: "auto",
    boxShadow: "none",
    borderRadius: "24px",
  },
  textAlignCenter: {
    textAlign: "center",
  },
  verfiyAccountH4: (isMobileVersion) => ({
    fontWeight: "500",
    fontSize: isMobileVersion ? 16 : "22px",
    marginBottom: "10px",
    color: textTitleForgotPassword,
  }),
  textNormal: {
    color: textDescriptionForgotPassword,
    marginBottom: 0,
  },
  rowUsernameWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
  },
  imageEmail: {
    marginBottom: "5px",
  },
  pUsername: {
    margin: "0 6px",
    textAlign: "left",
    fontWeight: "500",
    color: emailTextForgotPassword,
  },
  spanTime: {
    color: countDownForgotPassword,
    fontWeight: "500",
    fontSize: "22px",
  },
  alertError: {
    marginTop: "20px",
    textAlign: "center",
  },
  marginBottom40: {
    marginBottom: "40px",
  },
  marginBottom24: {
    marginBottom: 24,
  },
  marginTop32: {
    marginTop: "32px",
  },
  marginTop24: {
    marginTop: 24,
  },
  buttonVerify: {
    height: 45,
    borderRadius: "6px",
    border: "none",
    fontWeight: "500",
  },
  buttonReuqestVerif: {
    height: 45,
    borderRadius: "6px",
    border: "none",
    fontWeight: "500",
  },
  wrapperButtonBack: {
    marginTop: "20px",
    textAlign: "center",
  },
  buttonBackStyle: {
    fontWeight: "500",
  },
  buttonBackMobile: {
    background: ColorSecondary,
    color: ColorPrimary,
    borderColor: ColorPrimary,
    borderRadius: "8px",
    fontSize: "14px",
    height: 45,
    fontWeight: 500,
  },
};

export default styles;
