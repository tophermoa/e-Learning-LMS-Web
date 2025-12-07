import { useState, useEffect } from 'react';
import { verifyOTP, redeemReward, checkUsernameReward } from '../../../../../../api/repositories';
import { useDispatch } from 'react-redux'
import { setInvalidToken } from '../../../../../../redux/features/main/invalidTokenSlice'
import { setOpenModalEarnReward, setDataRedeemReward, setIsCopy, setSnackMessage, setIsOpenSnack, setSnackBarTime } from '../../../../../../redux/features/rewards/rewardsSlice'

// for translate
import { useTranslation } from 'react-i18next';

const useActions = ({
    username, 
    expiredDate, 
    setExpiredDate, 
    countDown, 
    setIsOpenModalDetailRewards, 
    setIsOpenModalVerif,
    redeemRewardId,
    setRedeemRewardId,
    setOpenOutofstock,
    setRefetchListReward
}) => {
    const dispatch = useDispatch()
    const { t, i18n } = useTranslation();

    //State Data
    const [loading, setLoading] = useState(false);
    const [errInput, setErrInput] = useState(false);
    const [err, setError] = useState("");
    const [data, setData] = useState("");
    
    //State Show Button
    const [showInput, setShowInput] = useState(true);
    const [showVerify, setShowVerify] = useState(true);
    const [showRequest, setShowRequest] = useState(false);

    const handleVerifyRequest = async() => {
        setLoading(true);
        
        const payload = {
            username : username,
            check_username_type: 'general',
            xlocalization: "EN",
            reward_id: parseInt(redeemRewardId)
        }
        
        try {
            const {status, data} = await checkUsernameReward({data: payload});
            dispatch(setInvalidToken(status))
            if(status==200){
                // setExpiredDate(data.verification_code_expired_datetime);
                if(Array.isArray(data) === true){
                    if(data.length === 0){
                        dispatch(setIsCopy(false));
                        dispatch(setSnackMessage(t('feature.feature_rewards.popup_detail_reward.late_claim')));
                        dispatch(setIsOpenSnack(true));
                        setRefetchListReward(true);
                        dispatch(setSnackBarTime(5000));
                    }
                } else {
                    setShowInput(true);
                    setShowRequest(false);
                    setShowVerify(true);
                    setErrInput(false);
                    setError("");
                    countDown(data.verification_code_expired_datetime, data.verification_code_send_datetime);
                }
            }
        } catch(err) {
            setError(err);
        } finally {
            setData("");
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
                    
                    // alert("OTP success")
                    setIsOpenModalVerif(false)
                    fetchRedeemRewards()
                    setData("");
                } else if (status === 401) {
                    if(data.verification_code == "Too Many Validation Fails!"){
                    setError(t('feature.feature_rewards.popup_otp.too_many_attempts'));
                    setShowInput(false);
                    setShowVerify(false);
                    setShowRequest(true);
                    } else {
                        setError(t('feature.feature_rewards.popup_otp.incorrect_code'));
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
            setError(t('feature.feature_rewards.popup_otp.incorrect_code'));
        }
        setLoading(false);
    };

    const fetchRedeemRewards = async() => {
        
        try {
            const {status, data, message} = await redeemReward(parseInt(redeemRewardId));
            dispatch(setInvalidToken(status))
            if(status==200){
                if(Array.isArray(data) === true){
                    if(data.length === 0){
                        setOpenOutofstock(true)
                    }
                } else {
                    dispatch(setDataRedeemReward(
                        {
                            id:parseInt(data.id),
                            title:data.title,
                            image:data.image,
                            redeem_code:data.redeem_code
                        }
                    ))
                    dispatch(setOpenModalEarnReward(true))
                }
            }
        } catch(err) {
            // setError(err);
            console.log("Erro fetch Redeem Rewards "+err.message)
        } finally {
            setRedeemRewardId(null)
        }
    }

    const handlerBackModalMain = () => {
        setData("");
        setIsOpenModalVerif(false)
        setIsOpenModalDetailRewards(true)
        setShowInput(true);
        setShowVerify(true);
        setShowRequest(false);
        setError("");
    }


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
        data,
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