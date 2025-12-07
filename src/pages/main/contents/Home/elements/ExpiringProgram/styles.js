// color config
import { colorAlertExpiring, underFiveDaysLeft, aboveFiveDaysLeft, textTitleHome } from '../../../../../../config/constant/color/index'

const styles = {
    cardStyle:{
        padding:"20px 0 20px 20px",
        boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px'
    },
    titleOverdue:{
        fontSize:"22px",
        color:textTitleHome,
        lineHeight:"normal",
        paddingRight:16
    },
    iconWarning:{
        color:colorAlertExpiring
    },
    textWarning:{
        fontSize:"14px",
        color:colorAlertExpiring,
        lineHeight:"normal",
        fontWeight:"500"
    },
    avatarImg:{
        borderRadius:"4px",
        objectFit:"cover"
    },
    numberDaysLeft:{
        fontSize:"22px",
        lineHeight:"normal",
        fontWeight:"500"
    },
    textDaysLeft:{
        fontSize:"12px",
        lineHeight:"normal"
    }
}

export default styles;