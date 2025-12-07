import React,{ useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import ForgotPasswordMain from './ForgotPasswordMain';
import ForgotPasswordMethod from './ForgotPasswordMethod';
import { randBg } from '../../../utils';

const ForgotPassword = () => {
  document.querySelector("body").classList.add("main-body", "light-mode", "ltr", "page-style1", "error-page");
  document.querySelector("body").classList.remove("app","sidebar-mini");

  const [isModalMain, setModalMain] = useState(true);
  const [isModalMethod, setModalMethod] = useState(false);
  const [username, setUsername] = useState("");
  const [expiredDate, setExpiredDate] = useState("");
  const [sendDate, setSendDate] = useState("");
  

  let navigate = useNavigate();

  const RouteChangePassword = (token, fullname) => {
    let path = `${import.meta.env.BASE_URL}change-password/`;
    navigate(path, {
      state:{
        accessToken: token,
        fullName: fullname
      }
    });
  };

  const handlerSuccessMethod = (token, fullName) => {
    RouteChangePassword(token, fullName);
  }

  useEffect(() => {
    randBg();
  }, [])

  return(
    <div className="page">
      <div className="page-single">
        {(isModalMain) && 
          <ForgotPasswordMain 
          setUsername={setUsername}
          setModalMain={setModalMain}
          setModalMethod={setModalMethod}
          setExpiredDate={setExpiredDate}
          setSendDate={setSendDate}/>}

        {(isModalMethod) && 
          <ForgotPasswordMethod 
            username={username} 
            expiredDate={expiredDate}
            sendDate={sendDate}
            setModalMain={setModalMain}
            setModalMethod={setModalMethod}
            setExpiredDate={setExpiredDate}
            setSendDate={setSendDate}
            handlerSuccessMethod={handlerSuccessMethod}/>}
      </div>
    </div>
  )
}

ForgotPassword.propTypes = {};

ForgotPassword.defaultProps = {};

export default ForgotPassword;