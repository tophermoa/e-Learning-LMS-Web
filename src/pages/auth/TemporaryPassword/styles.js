// color config
import { textDescriptionTemporaryPassword, textTitleTemporaryPassword, emailTextTemporaryPassword } from '../../../config/constant/color/index'

const styles = {
    cardWrapper:{
        width: '424px',
        margin: 'auto',
        boxShadow: 'none',
        borderRadius: '24px',
        padding:'8px'
    },
    textTitleExpiredPassword:{
        fontSize: '22px',
        fontWeight: '500',
        marginBottom:'6px',
        color:textTitleTemporaryPassword
    },
    textDescExpiredPassword:{
        color: textDescriptionTemporaryPassword,
        marginBottom:'29px'
    },
    buttonRequestPassword:{
        borderRadius: '6px',
        border: 'none',
        fontWeight:'500'
    },
    cardModalHasSent:{
        width: '424px',
        margin: 'auto',
        boxShadow: 'none',
        borderRadius: '24px',
        padding:'8px',
        lineHeight: 1.4
    },
    divTextTemporary:{
        fontSize: '22px',
        fontWeight: '500',
        marginBottom:'17px',
        color:textTitleTemporaryPassword
    },
    rowImageEmailUsername:{
        alignItems:'center',
        justifyContent:'center',
        marginBottom:'32px',
        display:"flex",
        alignContent:"center"
    },
    marginBottom5:{
        marginBottom:'0'
    },
    pUsername:{
        margin:'0 6px',
        textAlign: 'left',
        fontWeight:'500',
        color:emailTextTemporaryPassword
    },
    buttonBackToLogin:{
        borderRadius: '6px',
        border: 'none',
        fontWeight:'500'
    },
    fontfamilyRoboto:{
        fontFamily: 'Roboto'
    }
}

export default styles