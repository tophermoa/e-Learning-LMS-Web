import { whiteColor, colorTextDesc, teamMonitoringText, borderShowTeam, backgroundBorderShowTeam } from '../../../../../../../../config/constant/color/index';

const styles = {
    wrapperCardOngoing:{
        width:"100%",
        height:"100%",
        borderRadius:"8px"
    },
    bodyStyleCardOngoing:{
        height:"100%",
        padding:0,
        boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px'
    },
    paddingRow:{
        padding:"20px 0 20px 20px"
    },
    totalOngoing:{
        width:"100%",
        textAlign:"left",
        fontWeight:"500",
        fontSize:"16px",
        marginBottom:"10px"
    },
    rowCardStyle:{
        display:"flex",
        justifyContent:"center",
        flexDirection:'column',
        width:"100%",
        maxWidth:"180px"
    },
    thumbnailWrapper:{
        width:"100%",
        height:"114px",
        borderRadius:"8px",
        marginBottom:"10px"
    },
    thumbnailStyle:{
        objectFit:"cover",
        borderRadius:"8px"
    },
    programNameWrapper:{
        height:"38px",
        fontSize:"14px",
        fontWeight:"500",
        color:teamMonitoringText,
        textAlign:"left",
        marginBottom:"10px"
    },
    programName:{
        overflow:"hidden",
        textOverflow:"ellipsis",
        lineHeight:"normal"
    },
    middleWrapper:{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        flexDirection: "row"
    },
    membersCompleteImg:{
        width:"16px",
        marginRight:"3px"
    },
    membersCompleteWord:{
        fontSize:"12px",
        color:colorTextDesc,
        lineHeight:"normal"
    },
    btnView:{
        color:whiteColor,
        border:"none",
        borderRadius:"6px",
        fontSize:"12px",
        height:"29px"
    },
    noUser:{
        fontSize:"14px",
        color:colorTextDesc
    }
}

export default styles