import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { checkUsername, verifyOTP } from '../../../../api/repositories';
import { setInvalidToken } from '../../../../redux/features/main/invalidTokenSlice'


const useActions = ({username, handlerSuccessMethod, expiredDate, setExpiredDate, setModalMain, setModalMethod, countDown}) => {
    const dispatch = useDispatch()
    
    //State Data
    const [loading, setLoading] = useState(false);
    const [errInput, setErrInput] = useState(false);
    const [err, setError] = useState("");
    const [data, setData] = useState("");
    // const [expiredTime, setExpiredTime] = useState("");
    //State Show Button
    const [showInput, setShowInput] = useState(true);
    const [showVerify, setShowVerify] = useState(true);
    const [showRequest, setShowRequest] = useState(false);
    // const [intervalAll, setIntervalAll] = useState();
    
    // const handleCountDown = () => {
    //     const intervalTime = setInterval(() => {
    //         const start = new Date().getTime();
    //         const end = new Date(expiredDate).getTime();
            
    //         const time = end - start;
            
    //         let minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    //         let seconds = Math.ceil((time % (1000 * 60)) / 1000);

    //         setExpiredTime(
    //             (minutes < 10 ? '0' + minutes : minutes) + ":" +
    //             (seconds < 10 ? '0' + seconds : seconds)
    //         );
            
    //         if(time < 0) {
    //         clearInterval(intervalAll);
    //         setExpiredTime("00:00");
            
    //         setShowInput(false);
    //         setError("Verification code has expired.");
            
    //         setShowVerify(false);
    //         setShowRequest(true);
    //         }
    //     }, 1000);
    //     setIntervalAll(intervalTime);
    // }

    const handleVerifyRequest = async() => {
        setLoading(true);
        
        const payload = {
            username : username,
            check_username_type: 'otp'
        }
        
        try {
            const {status, data} = await checkUsername({data: payload});
            dispatch(setInvalidToken(status))
            if(status==200){
                // setExpiredDate(data.verification_code_expired_datetime);
                setShowInput(true);
                setShowRequest(false);
                setShowVerify(true);
                setErrInput(false);
                setError("");
                countDown(data.verification_code_expired_datetime, data.verification_code_send_datetime);
            }
        } catch(err) {
            setError(err);
        }

        setLoading(false);
    }

    const handleVerifyOTP = async() => {
        setLoading(true);
        
        if(data != null && data != ""){
            const payload = {
                username: username,
                otp : data,
                firebase_token: "1",
                brand: "1",
                model: "1",
                serial_number: "1",
                platform: "1",
                version: "1"
            };
            
            try {
            const { status, data, message } = await verifyOTP({ data: payload });
            dispatch(setInvalidToken(status))
                if (status === 200) {
                    const accessToken = data.user.token;
                    const fullname = data.firstname + " " + data.lastname;
                    
                    handlerSuccessMethod(accessToken, fullname);
                } else if (status === 401) {
                    if(data.verification_code == "Too Many Validation Fails!"){
                    setError("Too many failed verify attempts.");
                    setShowInput(false);
                    setShowVerify(false);
                    setShowRequest(true);
                    } else {
                        setError("The verification code you entered is incorrect.");
                        setErrInput(true);
                    }
                }
            } catch(err) {
                setErrInput(true);
                setError(err?.message);
            } finally {
                setLoading(false);
            }
        } else {
            setErrInput(true);
            setError("The verification code you entered is incorrect.");
        }
        setLoading(false);
    };

    const handlerBackModalMain = () => {
        // clearInterval(intervalAll);
        setModalMain(true);
        setModalMethod(false);
    }

    // useEffect(() => {
    //     clearInterval(intervalAll);
    //     handleCountDown();
        
    // }, [expiredDate]);

    useEffect(() => {
        setError("");
        setErrInput(false);
    }, [data]);


    return{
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
    }
}


export default useActions;