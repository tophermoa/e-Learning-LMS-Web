import React from "react";
import { Card, Button } from 'antd';
import { useDispatch, useSelector } from 'react-redux'
import { checkUsername } from "../../../api/repositories";
import { setInvalidToken } from '../../../redux/features/main/invalidTokenSlice'

// import styles
import styles from './styles'

const ModalExpiredPwd = ({ handleHasSentTemporary, username }) => {
    const dispatch = useDispatch()

    const sendTemporaryPassword = async() => {
        const payload = {
            check_username_type : "refreshTemporaryPassword",
            username : username
        }

        try {
            const { status, data } = await checkUsername({data: payload});
            dispatch(setInvalidToken(status))
            if(status == 200) {
                handleHasSentTemporary(data.user.email);
            }
        } catch(err) {
            console.log(err);
        };
    } ;

    return(
        <Card style={styles.cardWrapper}>
            <div style={styles.textTitleExpiredPassword}>Temporary Password Has Expired</div>
            <p style={styles.textDescExpiredPassword}>Your temporary password has expired. <br/>Please request a new temporary password below.</p>
            <Button
                className="btn btn-sm btn-primary btn-block"
                style={styles.buttonRequestPassword}
                name="btn-login"
                onClick={sendTemporaryPassword}
                >
                Request Password
            </Button>
        </Card>
    );
}

export default ModalExpiredPwd;