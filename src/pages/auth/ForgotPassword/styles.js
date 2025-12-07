// color config
import { borderInputForgotPassword, borderErrorInputForgotPassword, textDescriptionForgotPassword, textInputForgotPassword, emailTextForgotPassword, countDownForgotPassword, textTitleForgotPassword } from '../../../config/constant/color/index'

const styles = {
    cardWrapper:{
        width: 'fit-content',
        margin: 'auto',
        boxShadow: 'none',
        borderRadius: '24px'
    },
    titleWrapper:{
        textAlign:'center',
        marginBottom:'20px'
    },
    titleH4:{
        fontWeight: '500',
        fontSize: '22px',
        marginBottom:'10px',
        color:textTitleForgotPassword
    },
    titleP:{ 
        color: textDescriptionForgotPassword
    },
    alertMessage:{
        marginBottom:'20px'
    },
    formItemStyle:{
        marginBottom: '40px'
    },
    colWrapper:{
        marginBottom:'20px'
    },
    buttonStyle:{
        borderRadius: '6px',
        border: 'none',
        fontWeight: '500'
    },
    linkStyle:{
        fontWeight: '500'
    },
    allWrapper:{
        width: '30%',
        maxWidth:'430px',
        margin: 'auto',
        boxShadow: 'none',
        borderRadius: '24px'
    },
    textAlignCenter:{
        textAlign:'center'
    },
    verfiyAccountH4:{
        fontWeight: '500',
        fontSize: '22px',
        marginBottom: '10px',
        color:textTitleForgotPassword
    },
    textNormal:{
        color: textDescriptionForgotPassword,
        marginBottom:0
    },
    rowUsernameWrapper:{
        alignItems:'center',
        justifyContent:'center',
        marginBottom:'20px'
    },
    imageEmail:{
        marginBottom:'5px'
    },
    pUsername:{
        margin:'0 6px',
        textAlign: 'left',
        fontWeight:'500',
        color:emailTextForgotPassword
    },
    spanTime:{
        color: countDownForgotPassword,
        fontWeight:'500',
        fontSize:'22px'
    },
    alertError:{
        marginTop:'20px',
        textAlign:'center'
    },
    marginBottom40:{
        marginBottom:'40px'
    },
    marginTop32:{
        marginTop:'32px'
    },
    buttonVerify:{
        borderRadius: '6px',
        border: 'none',
        fontWeight: '500'
    },
    buttonReuqestVerif:{
        borderRadius: '6px',
        border: 'none',
        fontWeight: '500'
    },
    wrapperButtonBack:{
        marginTop:'20px',
        textAlign:'center'
    },
    buttonBackStyle:{ 
        fontWeight: '500'
    }
}

export default styles