import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    Card,
    Alert,
    Form,
    Input,
    Row,
    Col,
    Button,
    ConfigProvider
} from 'antd';
import { useDispatch, useSelector } from 'react-redux'
import { checkUsername } from '../../../api/repositories';
import { setInvalidToken } from '../../../redux/features/main/invalidTokenSlice'

// color config
import { borderInputForgotPassword, borderErrorInputForgotPassword, textInputForgotPassword } from '../../../config/constant/color/index'

// import styles
import styles from './styles'

const ForgotPasswordMain = ({ setExpiredDate, setUsername, setModalMain, setModalMethod, setSendDate }) => {
  const dispatch = useDispatch()

    const [loading, setLoading] = useState(false);
    const [err, setError] = useState("");
    const [errInput, setErrInput] = useState(false);
    const [data, setData] = useState({
        "email_account":""
    });

    const changeHandler = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
        setError("");
    };

    const handleCheckUsername = async(e) => {
      setLoading(true);
      if(data["email_account"]){
        const payload = {
          username : data["email_account"],
          check_username_type: 'otp'
        };

        try {
          const { data, status} = await checkUsername({ data: payload });
          dispatch(setInvalidToken(status))
          if (status === 200) {
            setUsername(data.username);
            setModalMain(false);
            setModalMethod(true);
            setExpiredDate(data.verification_code_expired_datetime);
            setSendDate(data.verification_code_send_datetime);
          } else {
            setError("Invalid username. Please try again.");
          }
        } catch(err) {
          setError(err?.message);
        }
      } else {
        setError("Invalid username. Please try again.");
        setErrInput(true);
      }
      setLoading(false);
    }

    const wording = 'Please enter your username. We will send a verification code to your email to reset your password.';

    return (
      <ConfigProvider theme={{
        token:{
            borderRadiusLG: 28,
            fontFamily: 'Roboto'
        }
      }}>
        <Card style={styles.cardWrapper}>
            <div style={styles.titleWrapper}>
                <h4 style={styles.titleH4}>Forgot Password</h4>
                <p style={styles.titleP}>Please enter your username. We will send a verification<br/>code to your email to reset your password.</p>
            </div>
            {err && <Alert message={err} type="error" className="alert-custom text-center" style={styles.alertMessage}/>}
            
            <Form onFinish={handleCheckUsername}>
              <Form.Item style={styles.formItemStyle}>
                <Input
                  type='text'
                  className="form-control"
                  style={{ borderRadius: '8px', color: textInputForgotPassword, borderColor: errInput ? borderErrorInputForgotPassword : borderInputForgotPassword , height: '40px'}}
                  id="id-username-forgot-password"
                  placeholder="Username"
                  name="email_account"
                  autoComplete="off"
                  onChange={changeHandler}
                  />
              </Form.Item>
              <Row>
                <Col span={24} style={styles.colWrapper}>
                  <Button
                    role="button"
                    name="btn-request-verification-code-forgot-password"
                    className="btn btn-sm btn-primary btn-block"
                    style={styles.buttonStyle}
                    htmlType="submit">
                      {loading ?
                          <span
                              role="status"
                              aria-hidden="true"
                              className="spinner-border spinner-border-sm ms-2">
                          </span> : 'Request Verification Code'}
                  </Button>
                </Col>
                <Col span={24} className="text-center">
                  <Link
                    to="/login"
                    className="btn-link box-shadow-0"
                    name="btn-back-forgot-password"
                    style={styles.linkStyle}
                  >
                    Back
                  </Link>
                </Col>
              </Row>
            </Form>
        </Card>
      </ConfigProvider>
    )
}

export default ForgotPasswordMain;