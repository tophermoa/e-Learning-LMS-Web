import React, { useState, useEffect } from "react";
import { LoginApp } from "../../api/repositories";
import axios from "axios";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  Row,
  Col,
  Image,
  Input,
  Form,
  Card,
  Button,
  Alert,
  ConfigProvider,
  Switch,
} from "antd";
import {
  setCookies,
  setAccessToken,
  setFullname,
  getAccessToken,
  setUsername,
  getUsername,
  randBg,
  setDataPercipio,
} from "../../utils";

import { useDispatch } from "react-redux";
import { setLastLogin } from "../../redux/features/main/onboardingSlice";

import MoleawizLogo from "../../assets/images/svgs/ic_logo_login.svg";
import PasswordHide from "../../assets/images/svgs/ic_passwordhide_changepassword.svg";
import PasswordShow from "../../assets/images/svgs/ic_passwordshow_changepassword.svg";

// color config
import {
  ColorPrimary,
  borderInputLogin,
  borderErrorInputLogin,
  switchOnLogin,
  borderInputLoginFocus,
} from "../../config/constant/color/index";

const Login = ({ isMobileVersion }) => {
  document
    .querySelector("body")
    .classList.add(
      "main-body",
      "light-mode",
      "ltr",
      "page-style1",
      "error-page",
    );
  document.querySelector("body").classList.remove("app", "sidebar-mini");

  const dispatch = useDispatch();

  const [user, setUser] = useState("");
  const [pwd, setPwd] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [hidePwd, sethidePwd] = useState(true);
  const [num1, setNum1] = useState();
  const [num2, setNum2] = useState();
  const [sum, setSum] = useState();
  const [flagSum, setFlagSum] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const [errInput, setErrInput] = useState([
    { value: true, name: "username" },
    { value: true, name: "password" },
    { value: true, name: "answers" },
  ]);

  if (getAccessToken()) {
    return <Navigate to="/home" replace={true} />;
  }

  let navigate = useNavigate();

  const RouteChangeHome = () => {
    let path = `${import.meta.env.BASE_URL}home/`;
    navigate(path, {
      state: {
        successPassword: 0,
      },
    });
  };

  const RouteChangePassword = (token, fullname) => {
    let path = `${import.meta.env.BASE_URL}change-password/`;
    navigate(path, {
      state: {
        accessToken: token,
        fullName: fullname,
      },
    });
  };

  const RouteTemporaryPassword = (value) => {
    let path = `${import.meta.env.BASE_URL}temporary-password/`;
    navigate(path, {
      state: {
        username: value,
      },
    });
  };

  const getLocalStorage = () => {
    const rememberData = getUsername();
    const rememberDataJSON = JSON.parse(rememberData);

    if (rememberDataJSON != null && rememberDataJSON.isChecked == true) {
      setUser(rememberDataJSON.username);
    }
  };

  const resetErrInput = () => {
    setErrInput([
      { value: true, name: "username" },
      { value: true, name: "password" },
      { value: true, name: "answers" },
    ]);
  };

  useEffect(() => {
    getLocalStorage();
    captchaSum();
    randBg();
  }, []);

  useEffect(() => {
    if (flagSum) {
      setErrMsg("");
      resetErrInput();
    } else {
      setFlagSum(true);
    }
  }, [user, pwd, sum]);

  const handleSubmitLogin = async (e) => {
    setLoading(true);
    const validate = validateForm();
    const sumNumber = num1 + num2;
    const newErrInput = { ...errInput };

    if (!validate) {
      if (sum == sumNumber) {
        const payload = {
          username: "moacio",
          password: "Indonesia1!",
          firebase_token: "",
          brand: "",
          model: "",
          serial_number: "",
          platform: "Web",
          version: "",
        };

        try {
          const { data, status, message } = await LoginApp({ data: payload });

          if (data && status === 200) {
            const accessToken = data.user.token;
            const fullName = data.firstname + " " + data.lastname;

            const jsonRememberMe = {};
            jsonRememberMe["username"] = user;
            jsonRememberMe["isChecked"] = isChecked;
            setUsername(JSON.stringify(jsonRememberMe));
            setDataPercipio(data.is_show_percipio, data.percipio_login_url, data.percipio_logout_url);

            if (data.is_recover_pass == 1) {
              RouteChangePassword(accessToken, fullName);
            } else {
              setAccessToken(accessToken);
              setFullname(fullName);
              RouteChangeHome();
            }

            dispatch(setLastLogin(data.last_login_platform));
          } else {
            if (status == 419) {
              RouteTemporaryPassword(user);
            } else {
              if (message.indexOf("attempts.") > -1) {
                const splitMsg = message.split(".");
                const msg = (
                  <>
                    {splitMsg[0]}.<br />
                    {splitMsg[1]}.
                  </>
                );
                setErrMsg(msg);
              } else {
                setErrMsg(message);
              }
              setFlagSum(false);
              setSum("");
              newErrInput[0].value = false;
              newErrInput[1].value = false;
            }
          }
        } catch (err) {
          console.log(err)
          setErrMsg("There\'s a data communication problem with the system.\n Please contact Customer Support");
        } finally {
          setLoading(false);
        }
      } else {
        newErrInput[2].value = false;
        setFlagSum(false);
        setSum("");
        setErrMsg("Invalid answer. Please try again.");
      }
    } else {
      setErrMsg("Invalid login credentials. Please try again.");
    }

    captchaSum();
    setErrInput(newErrInput);
    setLoading(false);
  };

  const captchaNumber = () => {
    return Math.ceil(Math.random() * 15);
  };

  const captchaSum = () => {
    setNum1(captchaNumber());
    setNum2(captchaNumber());
  };

  const validateForm = () => {
    const dataValidate = [
      { value: user, name: "username" },
      { value: pwd, name: "password" },
    ];

    let newErrInput = { ...errInput };
    let sign = 0;

    dataValidate.map((field, i) => {
      if (field.value == "" || field.value == null) {
        newErrInput[i].value = false;
        sign++;
      }
    });

    if (sign > 0) {
      setErrInput(newErrInput);
      return sign;
    }
  };

  return (
    <ConfigProvider
      theme={{
        components: {
          Switch: {
            colorPrimary: switchOnLogin,
            colorPrimaryHover: switchOnLogin,
          },
          Input: {
            colorBorder: borderInputLogin,
            activeBorderColor: borderInputLoginFocus,
            activeShadow: false,
            hoverBorderColor: false,
          },
        },
        token: {
          colorPrimary: ColorPrimary,
        },
      }}
    >
      <div className="page login-page" style={{ fontFamily: "Roboto" }}>
        <div className="page-single">
          <Card
            style={{
              width: isMobileVersion ? "90%" : "31%",
              maxWidth: "430px",
              margin: "auto",
              boxShadow: "none",
              borderRadius: "24px",
            }}
          >
            <div className="text-center mb-6">
              <Image src={MoleawizLogo} preview={false} />
            </div>
            {errMsg && (
              <Alert
                message={errMsg}
                type="error"
                className="mb-4 alert-custom text-center"
              />
            )}
            <Form onFinish={handleSubmitLogin}>
              <Form.Item className="mb-4">
                <Input
                  type="text"
                  className="form-control"
                  style={{
                    borderRadius: "8px",
                    border: "1px solid",
                    borderColor: errInput[0].value
                      ? borderInputLogin
                      : borderErrorInputLogin,
                    height: "40px",
                  }}
                  id="id-username-login"
                  placeholder="Username"
                  onChange={(e) => setUser(e.target.value)}
                  autoComplete="off"
                  value={user}
                />
              </Form.Item>
              <Form.Item className="mb-4">
                <div className="d-flex" style={{ position: "relative" }}>
                  <Input
                    type={hidePwd ? "password" : "false"}
                    className="form-control d-flex"
                    style={{
                      borderRadius: "8px",
                      border: "1px solid",
                      borderColor: errInput[1].value
                        ? borderInputLogin
                        : borderErrorInputLogin,
                      height: "40px",
                    }}
                    id="id-password-login"
                    placeholder="Password"
                    onChange={(e) => setPwd(e.target.value)}
                    value={pwd}
                  />
                  <div
                    name="btn-hide-password-login"
                    style={{
                      cursor: "pointer",
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      right: "5%",
                    }}
                    onClick={() => sethidePwd(!hidePwd)}
                  >
                    {hidePwd ? (
                      <Image
                        src={PasswordShow}
                        preview={false}
                        width={22}
                        height="100%"
                      />
                    ) : (
                      <Image
                        src={PasswordHide}
                        preview={false}
                        width={22}
                        height="100%"
                      />
                    )}
                  </div>
                </div>
              </Form.Item>

              <Form.Item className="mb-4">
                <div className="d-flex">
                  <div
                    style={{
                      fontWeight: "500",
                      minWidth: "max-content",
                      margin: "auto 10px auto auto",
                    }}
                  >
                    <span id="id-captcha-num1-login">{num1}</span>
                    <span> + </span>
                    <span id="id-captcha-num2-login">{num2}</span>
                    <span> = </span>
                  </div>
                  <Input
                    type="number"
                    className="form-control"
                    style={{
                      borderRadius: "8px",
                      border: "1px solid",
                      borderColor: errInput[2].value
                        ? borderInputLogin
                        : borderErrorInputLogin,
                      height: "40px",
                    }}
                    id="id-captcha-your-answer-login"
                    placeholder="Your answer"
                    onChange={(e) => setSum(e.target.value)}
                    value={sum}
                  />
                </div>
                <Row></Row>
              </Form.Item>

              <Row style={{ justifyContent: "end", marginBottom: "35px" }}>
                <span style={{ fontWeight: "500", marginRight: "8px" }}>
                  Remember Me
                </span>
                <Switch
                  checked={isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                  name="btn-remember-me-login"
                />
              </Row>

              <Row>
                <Col span={24} className="mb-4">
                  <Button
                    role="button"
                    className="btn btn-sm btn-primary btn-block"
                    style={{
                      borderRadius: "6px",
                      border: "none",
                      fontWeight: "500",
                    }}
                    name="btn-login"
                    htmlType="submit"
                  >
                    {loading ? (
                      <span
                        role="status"
                        aria-hidden="true"
                        className="spinner-border spinner-border-sm ms-2"
                      ></span>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </Col>
                <Col span={24} className="text-center">
                  <Link
                    to="/forgot-password"
                    className="btn-link box-shadow-0"
                    name="btn-forgot-your-password-login"
                    style={{ fontWeight: "500" }}
                  >
                    Forgot your password?
                  </Link>
                </Col>
              </Row>
            </Form>
          </Card>
        </div>
      </div>
    </ConfigProvider>
  );
};

Login.propTypes = {};

Login.defaultProps = {};

export default Login;
