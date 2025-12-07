import React, { useState, useEffect } from "react";
import {
    Link,
    useNavigate,
    useLocation,
    useSearchParams,
  } from "react-router-dom";
import { Loader } from "../../components/Loader";
import { FetchAutoLogin, FetchProgramByProgramUUID } from "../../api/repositories";

import { useDispatch } from 'react-redux'

import { setCookies, setAccessToken, setFullname, getAccessToken, setUsername, getUsername, randBg } from "../../utils";

import { setLastLogin } from '../../redux/features/main/onboardingSlice'

const AutoLogin = () => {
    const [searchParams] = useSearchParams();
    const [errMsg, setErrMsg] = useState('');
    const [loadingAuto, setLoadingAuto] = useState(true)
    const token = searchParams.get('token');
    const page = searchParams.get('page');
    const programId = searchParams.get('program_id'); // get Program UUID from URI

    const dispatch = useDispatch();
    let navigate = useNavigate();

    const location = useLocation();
    const locPathname = location.pathname;
    // const arrId = locPathname.split("/");

    const RouteChangeHome = () => {
      let path = `${import.meta.env.BASE_URL}home/`;
      navigate(path, {
        state:{
          successPassword : 0
        }
      });
    };

    const RouteMyLearningJourney = () => {
      let path = `${import.meta.env.BASE_URL}my-learning-journey/`;
      navigate(path, {
        state:{
          successPassword : 0
        }
      });
    };

    const RouteProgramDescDetail = (program_id) => {
      let path = `${import.meta.env.BASE_URL}my-learning-journey/journey/${program_id}`;
      navigate(path, {
        state:{
          successPassword : 0
        }
      });
    };
    
    const fetchDetailProgramId = async (e) => {
      
      const programUUID = programId;
      
          try {
            const { data, status, message } = await FetchProgramByProgramUUID(programUUID);
            
            if (data && status === 200) {
              RouteProgramDescDetail(data.id)
  
            } else {
              console.log("Failed to Fetch Program ID")
            }
          } catch(err) {
            console.log("Error to Fetch Program ID")
          } finally {
            
          }
  
          
      
      
    };

    const autolog = async (e) => {
        setLoadingAuto(true)
        
        const payload = {
            "token":token
        }

            try {
              const { data, status, message } = await FetchAutoLogin({data: payload});
              
              if (data && status === 200) {
                const accessToken = data.user.token;
                const fullName = data.firstname + " " + data.lastname;
                
                const jsonRememberMe = {};
                jsonRememberMe['username'] = data.username;
                jsonRememberMe['isChecked'] = false;
                setUsername(JSON.stringify(jsonRememberMe));
                
                
                
                setAccessToken(accessToken);
                setFullname(fullName);
                
                switch (page) {
                  case 'list-program':
                    RouteMyLearningJourney();
                    break;
                  case 'detail-program':
                    fetchDetailProgramId();
                    break;
                  default:
                    RouteChangeHome();
                    break;
                }
                
                dispatch(setLastLogin(data.last_login_platform));
    
              } else {
                if(message.indexOf('attempts.') > -1){
                  const splitMsg = message.split(".")
                  const msg = (
                    <>{splitMsg[0]}.<br/>{splitMsg[1]}.</>
                  )
                  setErrMsg(msg);
                } else {
                  setErrMsg(message);
                }
                  
                  
                  
                
              }
            } catch(err) {
              setErrMsg(err.message);
            } finally {
                setLoadingAuto(false)
            }
    
            
        
        
      };

      useEffect(() => {
        autolog()
      }, [])

    return(
        <>
            {
                loadingAuto ?
                    <Loader />
                        :
                        errMsg !== '' ? errMsg : ''
            }
        </>
    )
}

export default AutoLogin