import {
  colorBorderInputForm,
  ColorSecondary,
  backgroundCard,
  ColorPrimary,
  ColorTertiari,
  colorTextTitle,
  colorAlertRedDark,
  textTitleMyLearningJourney,
  colorTextDesc,
  colorTransparentBackgroundGrey,
  colorTextTitleMobile,
} from "../../../../../../config/constant/color/index";

const styles = {
  margin0: {
    margin: 0,
  },
  needReviewSpan: {
    color: ColorPrimary,
  },
  notNeedReviewSpan: {
    color: colorTextTitle,
  },
  notNeedReviewSpanMobile: {
    color: colorAlertRedDark,
  },
  approvedSpanMobile: {
    color: "#17B52F",
  },
  linkTypePopover: {
    fontSize: 14,
    color: colorTextDesc,
    maxWidth: 265,
  },
  linkTypePopoverMobile: {
    fontSize: 14,
    color: colorTextDesc,
    maxWidth: "100%",
  },
  imagePopover: {
    borderRadius: 8,
    objectFit: "contain",
  },
  bodyStyle: {
    padding: "25px 0 24px 20px",
  },
  bodyStyleMobile: {
    padding: "18px 0 18px 18px",
    background: backgroundCard,
    boxShadow: "0px 2px 4px #0000000F",
    borderRadius: "6px",
  },
  cardStyle: {
    height: "calc(100vh - 158px)",
  },
  cardStyleMobile: {
    // height: "calc(100vh - 158px)",
    height: "100%",
    padding: "18px",
    background: "transparent",
    border: "none",
  },
  fontweight500: {
    fontWeight: "500",
    whiteSpace:"pre"
  },
  userFullNameMobile: {
    fontSize: 16,
    lineHeight: "19px",
    color: colorTextTitleMobile,
    marginBottom: 3,
    fontWeight: 500,
  },
  userNameMobile: {
    fontSize: 14,
    lineHeight: "16px",
    color: colorTextDesc,
  },
  fontweight500Mobile: {
    fontWeight: "500",
    color: colorTextTitleMobile,
    lineHeight: "12px",
    fontSize: 12,
    whiteSpace:"pre"
  },
  userSubmissionMobileHeader: {
    display: "flex",
    flexDirection: "row",
    alignItems: "flex-start",
    width: "85%",
    justifyContent: "space-between",
  },
  userSubmissionHeader: {
    display: "block",
  },
  filterStyle: {
    marginRight: "10px",
    fontSize: 12,
    color: textTitleMyLearningJourney,
  },
  listUserWrapper: {
    height: "auto",
    maxHeight: "calc(100vh - 263px)",
    overflowY: "auto",
    overflowX: "hidden",
    paddingRight: 20,
  },
  listUserWrapperMobile: {
    height: "auto",
    // maxHeight: "calc(100vh - 200px)",
    // overflowY: "auto",
    overflowX: "hidden",
    padding: "0px 18px 18px 18px",
  },
  userIdentity: {
    width: "50%",
    textAlign: "left",
  },
  userIdentity: {
    width: "50%",
    textAlign: "left",
  },
  userIdentityMobile: {
    width: "70%",
    textAlign: "left",
    marginBottom: 2,
  },
  userFullname: {
    fontWeight: 500,
    fontSize: 16,
  },
  userFullnameMobile: {
    fontWeight: 400,
    fontSize: 14,
    lineHeight: "16px",
    color: colorTextTitleMobile,
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  textColorGrey: {
    color: colorTextDesc,
  },
  textColorGreyMobile: {
    color: "#646464",
    fontSize: 12,
    lineHeight: "12px",
    fontWeight: 400,
  },
  userSubmission: {
    width: "30%",
    textAlign: "left",
  },
  userSubmissionMobile: {
    width: "100%",
    textAlign: "left",
  },
  width20: {
    width: "20%",
  },
  statusReview: {
    fontSize: 12,
    fontWeight: 500,
  },
  emptyStateWrapper: {
    fontSize: 14,
    fontWeight: 500,
    color: colorTextDesc,
  },
};

export default styles;
