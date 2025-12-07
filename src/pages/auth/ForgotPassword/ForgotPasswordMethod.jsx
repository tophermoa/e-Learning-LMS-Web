import React,{ useEffect, useState } from 'react';
import {
    Card,
    Button,
    Row,
    Form,
    Input,
    Col,
    Alert,
    ConfigProvider,
    Image
} from 'antd'
import EmailIcon from '../../../assets/images/svgs/ic_email_forgotpassword.svg';
import useActions from './Hooks/useActions';
import Countdown from "react-countdown";

// color config
import { borderInputForgotPassword, borderErrorInputForgotPassword, textInputForgotPassword } from '../../../config/constant/color/index'

// import styles
import styles from './styles'

const ForgotPasswordMethod = ({ username, handlerSuccessMethod, setModalMain, setModalMethod, expiredDate, sendDate, setExpiredDate, setSendDate  }) => {

  const [time, setTime] = useState();

  const renderer = ({ minutes, seconds, completed }) => {
    if (completed) {
      setShowInput(false);
      setShowVerify(false);
      setShowRequest(true);
      setError("Verification code has expired.");
      setTime(<span>00:00</span>);
    } else {
      return (
        <span>
          {minutes < 10 ? `0${minutes}` : `${minutes}`}:{seconds < 10 ? `0${seconds}` : `${seconds}`}
        </span>
      );
    }
  };
  
  const countDown = (expired, send) => {
    setTime(
      <Countdown date={Date.now() + (new Date(expired).getTime() - new Date(send).getTime())} renderer={renderer} />
    );
  }

  useEffect(() => {
    countDown(expiredDate, sendDate);
  }, []);
  
  const {
    loading,
    errInput,
    err,
    showInput,
    showRequest,
    showVerify,
    setData,
    setError,
    setShowInput,
    setShowVerify,
    setShowRequest,
    handleVerifyOTP,
    handleVerifyRequest,
    handlerBackModalMain,
  } = useActions({username, handlerSuccessMethod, expiredDate, setExpiredDate, setModalMain, setModalMethod, countDown});
  
  return(
    <ConfigProvider theme={{
      token:{
          borderRadiusLG: 28,
          fontFamily: 'Roboto'
      }
    }}>
      <Card style={styles.allWrapper}>
          <div style={styles.textAlignCenter}>
            <h4 style={styles.verfiyAccountH4}>Verify Your Account</h4>
            <p style={styles.textNormal}>Please enter the verification code sent to</p>
            <Row style={styles.rowUsernameWrapper} >
              <Image src={EmailIcon} preview={false} style={styles.imageEmail}/>
              <p style={styles.pUsername}>{username}</p>
            </Row>
            <div>
              <p style={styles.textNormal}>Expire in</p>
              <span style={styles.spanTime}>
                {time}
              </span>
            </div>
          </div>

          {err && <Alert message={err} type="error" className="alert-custom text-center" style={styles.alertError}/>}

          <Form onFinish={handleVerifyOTP}>
            {
              showInput ? 
              <Form.Item style={styles.marginBottom40}>
                <Input
                  type='number'
                  className="form-control"
                  style={{ borderRadius: '8px', color: textInputForgotPassword, borderColor: errInput ? borderErrorInputForgotPassword : borderInputForgotPassword , height: '60px', fontSize: '24px', letterSpacing: '5px', textAlign: 'center', marginTop:'20px'}}
                  id="id-verification-code-forgot-password"
                  placeholder="Verification Code"
                  name="verification_code"
                  autoComplete="off"
                  onChange={(e) => setData(e.target.value)}/>
              </Form.Item> : ""
            }
            <Row style={styles.marginTop32}>
              <Col span={24}>
                {
                  showVerify && <Button
                  role="button"
                  name="btn-verify-forgot-password"
                  className="btn btn-sm btn-primary btn-block"
                  style={styles.buttonVerify}
                  htmlType="submit">
                    {loading ?
                        <span
                            role="status"
                            aria-hidden="true"
                            className="spinner-border spinner-border-sm ms-2">
                        </span> :
                        "Verify" }
                  </Button>
                }
                {
                  showRequest && <Button
                  role="button"
                  name="btn-request-otp-forgot-password"
                  className="btn btn-sm btn-primary btn-block"
                  style={styles.buttonReuqestVerif}
                  onClick={handleVerifyRequest}>
                    {loading ?
                        <span
                            role="status"
                            aria-hidden="true"
                            className="spinner-border spinner-border-sm ms-2">
                        </span> : "Request Verification Code"}
                  </Button>
                }
              </Col>
              <Col span={24} style={styles.wrapperButtonBack}>
                <div
                  name="btn-back-forgot-password"
                  className="btn-link box-shadow-0"
                  style={styles.buttonBackStyle}
                  onClick={handlerBackModalMain}>
                    Back
                </div>
              </Col>
            </Row>
          </Form>
      </Card>
    </ConfigProvider>
  )
}

export default ForgotPasswordMethod;