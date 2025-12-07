// color config
import {
  textTitleMyLearningJourney,
  ColorPrimary,
  colorDividerModule,
  colorBackgroundChevronCollapse,
  listCourseBackground,
  dividerJourneyColor,
  colorIconChevronCollapse,
} from "../../../../../config/constant/color/index";

const isScallingVersion =
  (window.innerWidth <= 991 && window.innerWidth >= 768) ||
  window.innerWidth === 581;

const styles = {
  tooltipText: {
    fontWeight: "500",
  },
  essentialCompletion: {
    fontSize: "12px",
    color: textTitleMyLearningJourney,
  },
  ulSkeletonLoader: {
    marginBottom: 0,
  },
  liSkeletonLoader: {
    height: "49px",
  },
  avatarSkeletonLoader: {
    marginRight: "16px",
  },
  supportingSkeletonText: {
    fontSize: "12px",
    margin: "22px 0 12px 0",
  },
  ulSupportingSkeletonLoader: {
    marginBottom: 0,
  },
  liSupportingSkeletonLoader: {
    height: "49px",
  },
  avatarSupportingSkeletonLoader: {
    marginRight: "16px",
  },
  titleWrapperListModule: {
    color: textTitleMyLearningJourney,
  },
  titleWrapperChild: {
    display: "flex",
    justifyContent: "space-between",
  },
  moduleTextNumbering: {
    fontSize: "12px",
    fontWeight: "500",
    marginRight: "6px",
    width: "60px",
  },
  moduleTextNumberingMobile: {
    fontSize: "12px",
    fontWeight: "500",
    marginRight: "6px",
    width: isScallingVersion ? "9vw" : "19vw",
  },
  titleWrapperListModuleSupport: {
    color: textTitleMyLearningJourney,
  },
  titleWrapperChildListModuleSupport: {
    display: "flex",
  },
  moduleSupportTextNumbering: {
    fontSize: "12px",
    fontWeight: "500",
    marginRight: "6px",
    width: "60px",
  },
  textSupportingModules: {
    fontSize: "12px",
    margin: "18px 0 12px 0",
  },
  layoutStyle: {
    height: "100%",
    textAlign: "left",
  },
  siderStyle: {
    backgroundColor: listCourseBackground,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
  },
  siderStyleMobile: {
    // flex: '1 1 auto',
    backgroundColor: listCourseBackground,
    maxWidth: "auto",
    display: "block",
  },
  siderStyleMobilePageModulePlay: {
    display: "none",
  },
  siderChildWrapper: {
    display: "flex",
    flexDirection: "column",
  },
  sliderChildWrapperMobile: {
    display: "none",
  },
  siderHeadWrapper: {
    borderBottom: "1px solid " + dividerJourneyColor,
  },
  siderHeadChildWrapperSkeletion: {
    display: "flex",
    padding: "18px 0 21px 40px",
    lineHeight: "normal",
  },
  siderHeadChildWrapperSkeletionMobile: {
    display: "flex",
    padding: "18px",
    lineHeight: "normal",
  },
  siderHeadSkeletonLoader: {
    minWidth: "320px",
  },
  siderHeadChildWrapper: {
    display: "flex",
    padding: "18px 0 21px 40px",
  },
  siderHeadChildWrapperMobile: {
    display: "flex",
    padding: "18px",
  },
  textLengthCourse: {
    fontSize: "22px",
    color: textTitleMyLearningJourney,
    lineHeight: "1.4",
    fontWeight: "500",
    minWidth:"max-content"
  },
  textLengthCourseMobile: {
    fontSize: "16px",
    color: textTitleMyLearningJourney,
    lineHeight: "1.4",
    fontWeight: "500",
  },
  textPercentCompleteCourse: {
    fontSize: "22px",
    color: ColorPrimary,
    lineHeight: "1.4",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  textPercentCompleteCourseMobile: {
    fontSize: "16px",
    color: ColorPrimary,
    lineHeight: "1.4",
  },
  collapseWrapper: {
    overflowY: "auto",
  },
  collapseStyle: {
    border: "1px #E5E5E6 solid",
  },
  collapseButtonStyle: {
    backgroundColor: colorBackgroundChevronCollapse,
    borderRadius: "50%",
    padding: "6px",
  },
  collapseButtonStyleMobile: {
    color: ColorPrimary,
  },
  contentWrapper: {
    backgroundColor: "#FFFFFF",
    lineHeight: "normal",
    overflowY: "auto",
  },
  contentWrapperMobile: {
    backgroundColor: "#FFFFFF",
    lineHeight: "normal",
    width: "100%",
  },
  contentWrapperMobilePageModulePlay: {
    backgroundColor: "#FFFFFF",
    lineHeight: "normal",
    width: "100%",
    height: "100%",
  },
  hiddenEl: {
    position: "absolute",
    visibility: "hidden",
    width: "100%",
    overflow: "hidden",
    zIndex: "3",
    bottom: 0,
  },
  themeToken: {
    fontFamily: "Roboto",
    colorPrimary: ColorPrimary,
  },
  themeComponentsCollapse: {
    headerBg: listCourseBackground,
    borderRadiusLG: 0,
    contentPadding: "16px 16px 20px 16px",
    headerPadding: "12px 16px 12px 16px",
  },
  themeComponentsDivider: {
    lineWidth: 2,
    colorSplit: colorDividerModule,
  },
};
export default styles;
