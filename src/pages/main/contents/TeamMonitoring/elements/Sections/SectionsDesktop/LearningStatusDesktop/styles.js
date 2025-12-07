import { whiteColor, teamMonitoringText, borderShowTeam, colorTextList, closeIconBackground, backgroundBorderShowTeam, ColorPrimary, ColorSecondary, colorTextTitle, colorTextDesc } from '../../../../../../../../config/constant/color/index';

const styles = {
    cardStyle:{
        width:"100%",borderRadius:"8px"
    },
    bodyStyle:{
        padding:"20px 0 20px 20px",
        boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px'
    },
    rowStyle:{
        marginBottom:"20px",
        marginRight:"20px"
    },
    col14:{
        display:"flex",
        alignItems:"center"
    },
    sizeLS:{
        fontWeight:"500",
        fontSize:"16px"
    },
    btnShow:{
        border:"1px solid "+borderShowTeam,
        borderRadius:"6px",
        backgroundColor:ColorSecondary,
        color:borderShowTeam,
        padding:"6px 12px",
        fontSize:"12px",
        fontWeight:"500",
        display:"flex",
        alignItems:"center",
        marginRight:"0",
        marginLeft:"auto"
    },
    lhnormal:{
        lineHeight:"normal"
    },
    fullname:{
        fontSize:"14px",
        fontWeight:"500"
    },
    size14:{
        fontSize:"14px"
    },
    totalOngoing:{
        fontWeight:"bold",
        color:colorTextDesc
    },
    ongoingTitle:{
        marginLeft:"7px",
        color:colorTextDesc
    },
    marginleft5:{
        marginLeft:"5px"
    },
    width40:{
        width:"40%"
    },
    flexEnd:{
        textAlign:"right",
        display:"flex",
        justifyContent:"flex-end",
        alignItems:"center"
    },
    marginright10:{
        marginRight:"10px"
    },
    icInfoTeamProfile:{
        color:ColorPrimary,
        fontSize:"24px"
    },
    flexStart:{
        display:"flex",
        justifyContent:"flex-start",
        alignItems:"center"
    },
    inputStyle:{
        color: colorTextList,
        width:280,
        borderRadius:28
    },
    flexEnd2:{
        display:"flex",
        justifyContent:"flex-end",
        alignItems:"center"
    },
    dpdIcStyle:{
        color:teamMonitoringText,
        pointerEvents:"none"
    },
    closeWrapper:{
        padding:'5px 10px',
        background:closeIconBackground,
        borderRadius:'50%',
        border:'none'
    },
    icClose:{
        color:colorTextDesc,
        fontSize:'14px'
    },
    borderRadius24:{
        borderRadius:"24px"
    },
    titleOngoingWrap:{
        marginBottom:"8px"
    },
    onGoingCount:{
        fontSize:"16px",
        fontWeight:"500"
    },
    dividerStyle:{
        margin:"0 0 12px 0"
    },
    dataModalWrap:{
        height:"auto",
        overflowY:"auto",
        maxHeight:"calc(100vh - 195px)"
    },
    programNameStyle:{
        marginLeft:"20px",
        width:"100%"
    },
    titleName:{
        marginBottom:12,
        fontSize:20,
        fontWeight:500,
        color:ColorPrimary
    }
}

export default styles