import {
  whiteColor,
  teamMonitoringText,
  borderShowTeam,
  greenProgress,
  backgroundBorderShowTeam,
  closeIconBackground, 
  iconCheckColor, 
  notConfirmedColorText, 
  colorAlertRedDark,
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
  bodyStyleCard: {
    padding: "20px 0 20px 20px",
    boxShadow: "3px 0 16px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
  },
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
    marginBottom: 11,
    fontSize: 14,
    fontWeight: 500,
    color: colorTextTitle,
    lineHeight: 1.2,
    marginLeft:8
  },
  footerListWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-start",
    marginLeft:8,
    width:"100%"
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
  wrapperClosed:{
      padding:'5px 10px',
      background:closeIconBackground,
      borderRadius:'50%',
      border:'none'
  },
  closeIcon:{
      color:colorTextDesc,
      fontSize:'14px'
  },
  borderradius24:{
      borderRadius:"24px"
  },
  modalContentWrapper:{
      maxHeight:'calc(100vh - 185px)',
      overflowY:"auto",
      overflowX:"hidden",
      paddingRight:"40px"
  },
  isiWrapper:{
      margin:"20px 0"
  },
  spanDetail:{
      fontSize:"16px",
      fontWeight:"500"
  },
  spanMemberConfirmed:{
      fontSize:"16px",
      fontWeight:"500",
      color:greenProgress
  },
  spanMemberNotConfirmed:{
      fontSize:"16px",
      fontWeight:"500",
      color:notConfirmedColorText
  },
  spanMemberDeclined:{
      fontSize:"16px",
      fontWeight:"500",
      color:colorAlertRedDark
  },
  skeletonContent:{
      maxHeight:'calc(100vh - 185px)',
      overflowY:"auto",
      overflowX:"hidden"
  },
  isiSkeletonWrapper:{
      margin:"20px 0"
  },
  skelDetailSpan:{
      fontSize:"16px",
      fontWeight:"bold"
  },
  skelMemberSpan:{
      fontSize:"16px",
      fontWeight:"bold"
  },
  listStyleNone:{
      listStyleType:'none'
  },
  wrapperOut:{
      maxHeight:'calc(100vh - 225px)',
      overflowY:"auto",
      overflowX:"hidden",
      paddingRight:32
  },
  descWrap:{
      marginBottom:20,
      fontSize:14
  },
  marginBottom31:{
      marginBottom:26
  },
  marginBottom11:{
      marginBottom:8
  },
  flexAlignCenter:{
      display:"flex",
      alignItems:"flex-start",
      lineHeight:"normal"
  },
  marginRight8FlexAlignCenter:{
      marginRight:8,
      display:"flex",
      alignItems:"center"
  },
  textDetailInfo:{
      fontSize:14,
      fontWeight:500,
      lineHeight:"normal",
      alignItems:"center",
      paddingRight:16
  },
  marginBottom20:{
      marginBottom:20
  }
};

export default styles;
