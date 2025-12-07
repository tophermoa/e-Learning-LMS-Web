import { textTitleHelpTopics, emailBackroundHelpTopics, textEmailHelpTopics, colorBackgroundMenuHelpTopics, backgroundContentHelpTopics, linkEmailText } from '../../../../config/constant/color';

const styles = {
    lastElementWrapper:{
        background:emailBackroundHelpTopics,
        borderRadius:'8px',
        padding:'25px 20px',
        width:'100%'
    },
    needMoreHelp:{
        color:textTitleHelpTopics,
        fontWeight:'500',
        margin:'auto 10px auto 0'
    },
    buttonEmail: {
        padding:'0',
        color: linkEmailText,
        display: 'flex',
        alignItems:'center'
    },
    layoutStyle:{
        height: '100%',
        textAlign: 'left',
        lineHeight:'normal'
    },
    siderStyle:{
        backgroundColor:colorBackgroundMenuHelpTopics,
        boxShadow: '3px 0 16px rgba(0, 0, 0, 0.1)'
    },
    wrapperStyle:{
        display:"flex",
        flexDirection:"column"
    },
    paddingHelpTopic:{
        padding:'20px 40px 20px'
    },
    textHelpTopic:{
        fontSize:'22px',
        color: textTitleHelpTopics,
        lineHeight: '1.3',
        fontWeight: '500'
    },
    listWrapper:{
        overflowY:"auto",
        border: '1px #E5E5E6 solid'
    },
    listItemStyle:{
        padding:'20px',
        fontWeight:'500'
    },
    contentStyle:{
        backgroundColor:backgroundContentHelpTopics,
        lineHeight: 'normal',
        overflowY:"scroll"
    }
}

export default styles