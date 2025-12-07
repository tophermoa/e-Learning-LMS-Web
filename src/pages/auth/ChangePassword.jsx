import React,{ useEffect, useState } from 'react';
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import {
    Card,
    Form,
    Alert,
    Button,
    Row,
    Col,
    Input,
    Image
} from 'antd'
import PasswordHide from '../../assets/images/svgs/ic_passwordhide_changepassword.svg';
import PasswordShow from '../../assets/images/svgs/ic_passwordshow_changepassword.svg';
import { changePassword } from '../../api/repositories';
import { useDispatch, useSelector } from 'react-redux'
import { randBg, setAccessToken, setFullname } from '../../utils';
import { setInvalidToken } from '../../redux/features/main/invalidTokenSlice'

// color config
import { borderInputChangePassword, borderErrorInputChangePassword,textInputChangePassword, textDescriptionChangePassword,textTitleChangePassword } from '../../config/constant/color/index'

const ChangePassword = () => {
  const dispatch = useDispatch()
  document.querySelector("body").classList.add("main-body", "light-mode", "ltr", "page-style1", "error-page");
  document.querySelector("body").classList.remove("app","sidebar-mini");

  const [pwd, setPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [hidePwd, setHidePwd] = useState(true);
  const [hideConfirmPwd, setHideConfirmPwd] = useState(true);
  const [errInput, setErrInput] = useState(false);
  const [err, setErr] = useState("");

  let navigate = useNavigate();
  let location = useLocation();

  if (!location.state) {
    return <Navigate to="/login" />;
  };
  
  const RouteChange = () => {
      let path = `${import.meta.env.BASE_URL}login/`;
      navigate(path, {
        state:{
          successPassword : 0
        }
      });
  };

  useEffect(() => {
    setErr("");
    setErrInput("");
  }, [pwd, confirmPwd])
  
  useEffect(() => {
    randBg();
  });

  const handleChangePassword = async() => {
    const messageAlert = (<>The password doesn’t match.<br/>Please review your input.</>);
    if(pwd == confirmPwd && pwd!="" && confirmPwd!="") {
        const token = location.state.accessToken;
        const fullname = location.state.fullName;
        const payload = {
            password : pwd,
            password_confirmation : confirmPwd,
            change_password_type : "temporary"
        }

        try {
            const { data, message , status } = await changePassword({data: payload}, token);
            dispatch(setInvalidToken(status))
            if(status == 200) {
                RouteChange();
            } else if(status == 400){
                setErr(message);
                setErrInput(true);
            } else {
                setErr(messageAlert);
                setErrInput(true);
            }
        } catch (err) {
            setErr(err);
        }
    } else {
        setErr(messageAlert);
        setErrInput(true);
    }
  }

  return(
    <div className="page">
      <div className="page-single">
        <Card style={{ width: '31%', maxWidth:'424px', margin: 'auto', boxShadow: 'none', borderRadius: '24px', padding:'8px' }}>
            
            <div className='text-center'>
                <h4 style={{ fontWeight: '500', fontSize: '22px', marginBottom: '10px', color:textTitleChangePassword }}>Change Password</h4>
                <p style={{ color: textDescriptionChangePassword, marginBottom:'20px' }}>Please create new password for your account.</p>
            </div>

            {err && <Alert message={err} type="error" className="alert-custom text-center" style={{marginBottom: '17px'}}/>}

            <Form onFinish={handleChangePassword}>
                <Form.Item style={{marginBottom: '20px'}}>
                    <div className="d-flex" style={{position:'relative'}}>
                        <Input
                        type={hidePwd ? 'password' : 'false'}
                        className="form-control d-flex"
                        style={{ borderRadius: '8px', color: textInputChangePassword, border: '1px solid', borderColor: errInput ? borderErrorInputChangePassword:borderInputChangePassword, height: '40px'}}
                        id="id-new-password-change-password"
                        placeholder="New Password"
                        onChange={(e) => setPwd(e.target.value)}
                        />
                        <div name="btn-hide-password-login" style={{ cursor:'pointer', position: 'absolute', top:0, bottom:0, right:'5%'  }} onClick={() => setHidePwd(!hidePwd)}>
                            {hidePwd ? <Image src={PasswordShow} preview={false} width={22} height="100%"/> : <Image src={PasswordHide} preview={false} width={22} height="100%"/>}
                        </div>
                    </div>
                </Form.Item>
                <Form.Item style={{marginBottom: '32px'}}>
                    <div className="d-flex" style={{position:'relative'}}>
                        <Input
                        type={hidePwd ? 'password' : 'false'}
                        className="form-control d-flex"
                        style={{ borderRadius: '8px', color: textInputChangePassword, border: '1px solid', borderColor: errInput ? borderErrorInputChangePassword:borderInputChangePassword, height: '40px'}}
                        id="id-confirm-new-password-change-password"
                        placeholder="Confirm New Password"
                        onChange={(e) => setConfirmPwd(e.target.value)}
                        />
                        <div name="btn-hide-change-password" style={{ cursor:'pointer', position: 'absolute', top:0, bottom:0, right:'5%'  }} onClick={() => setHidePwd(!hidePwd)}>
                            {hidePwd ? <Image src={PasswordShow} preview={false} width={22} height="100%"/> : <Image src={PasswordHide} preview={false} width={22} height="100%"/>}
                        </div>
                    </div>
                </Form.Item>
                <Row>
                    <Col span={24}>
                    <Button
                        role="button"
                        name="btn-change-password"
                        className="btn btn-sm btn-primary btn-block"
                        style={{ borderRadius: '6px', border: 'none', fontWeight: '500'}}
                        htmlType="submit">
                            Change Password
                    </Button>
                    </Col>
                </Row>
            </Form>
        </Card>
      </div>
    </div>
  )
}

export default ChangePassword;