import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import ModalExpiredPwd from "./ModalExpiredPwd";
import ModalHasSentPwd from "./ModalHasSentPwd";
import { randBg } from "../../../utils";

// import styles
import styles from './styles'

const TemporaryPassword = () => {
    document.querySelector("body").classList.add("main-body", "light-mode", "ltr", "page-style1", "error-page");
    document.querySelector("body").classList.remove("app","sidebar-mini");

    const [modalExpiredPwd, setModalExpiredPwd] = useState(true);
    const [modalHasSentPwd, setModalHasSentPwd] = useState(false);
    const [email, setEmail] = useState("");

    let navigate = useNavigate();
    let location = useLocation();

    if (!location.state) {
        return <Navigate to="/login" />;
    };

    const RouteChange = () => {
        let path = `${import.meta.env.BASE_URL}login`;
        navigate(path);
    };  

    const handleHasSentTemporary = (userEmail) => {
        setModalExpiredPwd(false);
        setModalHasSentPwd(true);
        setEmail(userEmail)
    }

    const handleBackLogin = () => {
        RouteChange();
    }

    useEffect(() => {
        randBg();
    });

    return (
        <div className="page login-page" style={styles.fontfamilyRoboto}>
            <div className="page-single text-center">
                {
                    modalExpiredPwd && <ModalExpiredPwd handleHasSentTemporary={handleHasSentTemporary} username={location.state.username}/>
                }

                {
                    modalHasSentPwd && <ModalHasSentPwd username={email} handleBackLogin={handleBackLogin}/>
                }
            </div>
        </div>
    );
}

export default TemporaryPassword;