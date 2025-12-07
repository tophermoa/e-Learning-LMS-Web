// color config
import { textTitleProfile, colorBackgroundBtnHover, colorBackgroundWrapper, colorBackgroundPhotoProfileUser, colorBackgroundBtnCameraProfile, colorIconCameraProfile, borderButtonExportProfile } from '../../../../../../../../../../../config/constant/color/index'

const styles = {
    contentWrapper:{
        background:colorBackgroundWrapper,
        padding:'40px',
        borderRadius: '8px',
        boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)',
        lineHeight:'normal',
        textAlign: 'left'
    },
    displayNone:{
        display: 'none'
    },
    buttonCamera:{
        position:'absolute', 
        right:0, 
        bottom:0, 
        backgroundColor:colorBackgroundBtnCameraProfile, 
        opacity:'0.75', 
        borderRadius:'50%', 
        border:'none', 
        width:'28px', 
        height:'28px'
    },
    iconCamera:{
        fontSize:'17px',
        color:colorIconCameraProfile
    },
    specProfile:{
        marginLeft:'20px'
    },
    userFullname:{
        fontSize:'22px',
        fontWeight:'500',
        color:textTitleProfile,
        marginBottom:'11px'
    },
    colRole:{
        marginRight:'20px'
    },
    valuePosition:{
        marginTop:'3px',
        fontWeight:'500',
        color:textTitleProfile
    },
    heightAuto:{
        height:'auto'
    },
    marginLeftRight:{
        margin:'0 20px'
    },
    buttonExportStyle:{
        width:'175px',
        borderRadius: '6px',
        // border: '1px solid '+borderButtonExportProfile,
        fontWeight:'500',
        height:'30px',
        fontSize:'12px'
    },
    themeToken:{
        fontFamily: 'Roboto',
        colorPrimaryHover: colorBackgroundBtnHover,
        colorPrimaryActive: colorBackgroundBtnHover
    },
    avatarStyle:{
        backgroundColor:colorBackgroundPhotoProfileUser,
        fontSize:'32px',
        fontWeight:'500',
        cursor:'pointer',
        border:'none'
    }
}

export default styles