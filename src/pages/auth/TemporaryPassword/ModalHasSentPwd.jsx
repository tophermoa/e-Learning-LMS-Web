import React from "react";
import { Card, Button, Row } from 'antd';
import EmailIcon from '../../../assets/images/svgs/ic_email_forgotpassword.svg';

// import styles
import styles from './styles'

const ModalHasSentPwd = ({ username, handleBackLogin }) => {
    return(
        <Card style={styles.cardModalHasSent}>
            <div style={styles.divTextTemporary}>Your new temporary password<br/>has been sent to</div>
            <Row style={styles.rowImageEmailUsername} >
                {/* <Image src={EmailIcon} preview={false} style={styles.marginBottom5}/> */}
                <img src={EmailIcon} style={styles.marginBottom5} alt="Icon Email Forgot Password" />
                <p style={styles.pUsername}>{username}</p>
            </Row>
            <Button
                className="btn btn-sm btn-primary btn-block"
                style={styles.buttonBackToLogin}
                name="btn-login"
                onClick={handleBackLogin}
                >
                Back to Login
            </Button>
        </Card>
    )
};

export default ModalHasSentPwd;