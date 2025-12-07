import { whiteColor, teamMonitoringText, overDueDate, borderShowTeam, closeIconBackground, backgroundBorderShowTeam, ColorPrimary, ColorSecondary, colorTextTitle, colorTextDesc } from '../../../../../../../config/constant/color/index';

const styles = {
    paddingleft8:{
        paddingLeft:"8px"
    },
    colorRed:{
        color:overDueDate
    },
    cardStyle:{
        width:"100%",
        height:"100%",
        borderRadius:"8px",
        marginBottom:"40px"
    },
    bodyStyle:{
        padding:"20px 20px 0 20px",
        boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px'
    },
    marginbottom20:{
        marginBottom:"20px"
    },
    flexCenter:{
        display:"flex",
        justifyContent:"flex-start",
        alignItems:"center"
    },
    selectedMember:{
        fontSize:"16px",
        fontWeight:"bold",
        marginRight:"15px"
    },
    btnGenerateEmail:{
        borderRadius:"6px",
        padding:"6px 12px",
        fontSize:"12px",
        fontWeight:"500",
        display:"flex",
        alignItems:"center",
        marginRight:"auto",
        marginLeft:"0"
    },
    marginImg:{
        marginTop:"-3px",
        marginRight:"4px"
    },
    lhnormal:{
        lineHeight:"normal"
    },
    dpdStyle:{
        display:"flex",
        justifyContent:"flex-end",
        alignItems:"center"
    },
    dpdIcon:{
        color:colorTextTitle,
        pointerEvents:"none"
    }
}

export default styles