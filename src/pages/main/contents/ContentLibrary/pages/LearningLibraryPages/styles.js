// color config
import {
  textTitleMyLearningJourney,
  backgroundCard,
  borderColorCollapseCL,
  colorIconChevronCollapse,
  ColorPrimary,
  colorDividerModule,
  colorBackgroundChevronCollapse,
  listCourseBackground,
  dividerJourneyColor,
} from "../../../../../../config/constant/color/index";

const styles = {
  colorCollapse: {
    color: colorIconChevronCollapse,
  },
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
  },
  moduleTextNumbering: {
    fontSize: "12px",
    fontWeight: "500",
    marginRight: "6px",
    minWidth: "60px",
  },
  titleWrapperListModuleSupport: {
    color: textTitleMyLearningJourney,
  },
  titleWrapperChild: {
    display: "flex",
    justifyContent: "space-between",
  },
  titleWrapperChildListModuleSupport: {
    display: "flex",
  },
  moduleSupportTextNumbering: {
    fontSize: "12px",
    fontWeight: "500",
    marginRight: "6px",
    minWidth: "60px",
  },
  textSupportingModules: {
    fontSize: "12px",
    margin: "18px 0 12px 0",
  },
  layoutStyle: {
    height: "100%",
    textAlign: "left",
  },
  siderStyleMobilePageModulePlay: {
    display: "none",
  },

  sliderChildWrapperMobile: {
    display: "none",
  },
  siderStyleMobile: {
    // flex: '1 1 auto',
    backgroundColor: listCourseBackground,
    maxWidth: "auto",
    display: "block",
  },
  layoutStyleMobile: {
    height: "100%",
    textAlign: "left",
    display: "flex",
    flexDirection: "column-reverse",
  },
  contentWrapperMobilePage: {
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
  siderStyle: {
    backgroundColor: listCourseBackground,
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
  },
  siderChildWrapper: {
    display: "flex",
    flexDirection: "column",
  },
  siderHeadWrapper: {
    borderBottom: "1px solid " + dividerJourneyColor,
  },
  siderHeadChildWrapperSkeletion: {
    display: "flex",
    padding: "18px 0 21px 40px",
    lineHeight: "normal",
  },
  textPercentCompleteCourseMobile: {
    fontSize: "16px",
    color: ColorPrimary,
    lineHeight: "1.4",
  },
  collapseButtonStyleMobile: {
    color: ColorPrimary,
  },
  siderHeadChildWrapperSkeletionMobile: {
    display: "flex",
    padding: "18px",
    lineHeight: "normal",
  },
  textLengthCourseMobile: {
    fontSize: "16px",
    color: textTitleMyLearningJourney,
    lineHeight: "1.4",
    fontWeight: "500",
  },
  siderHeadSkeletonLoader: {
    minWidth: "320px",
  },
  siderHeadChildWrapperMobile: {
    display: "flex",
    padding: "18px",
  },
  siderHeadChildWrapper: {
    display: "flex",
    padding: "18px 0 21px 40px",
  },
  textLengthCourse: {
    fontSize: "22px",
    color: textTitleMyLearningJourney,
    lineHeight: "1.4",
    fontWeight: "500",
    minWidth: 120,
  },
  textPercentCompleteCourse: {
    fontSize: "22px",
    color: ColorPrimary,
    lineHeight: "1.4",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  collapseWrapper: {
    overflowY: "auto",
  },
  collapseStyle: {
    border: `1px ${borderColorCollapseCL} solid`,
  },
  collapseButtonStyle: {
    backgroundColor: colorBackgroundChevronCollapse,
    borderRadius: "50%",
    padding: "6px",
  },
  contentWrapper: {
    backgroundColor: backgroundCard,
    lineHeight: "normal",
    overflowY: "scroll",
  },
  contentWrapperMobile: {
    backgroundColor: backgroundCard,
    lineHeight: "normal",
    overflowY: "scroll",
    display: "flex",
    flex: "unset",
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
