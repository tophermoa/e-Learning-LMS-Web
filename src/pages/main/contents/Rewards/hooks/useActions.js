import { useEffect, useState } from "react";
import { getDetailRewards, getUserProfile, detailProfile, getAllRewards, checkUsernameReward } from '../../../../../api/repositories'
import { useDispatch } from 'react-redux'
import { setIsCopy, setSnackMessage, setIsOpenSnack, setSnackBarTime } from '../../../../../redux/features/rewards/rewardsSlice'
import { setInvalidToken } from '../../../../../redux/features/main/invalidTokenSlice'
import { dataRewards } from '../constant'

// for translate
import { useTranslation } from 'react-i18next';

const useActions = (setIsOpenModalDetailRewards, setExpiredDate, setSendDate, setIsOpenModalVerif, setLoadingClickRedeem, redeemRewardId) => {
    const dispatch = useDispatch()
    const { t, i18n } = useTranslation();
    
    const [ loadingRewards, setLoadingRewards ] = useState(true)
    const [ listDataRewards, setListDataRewards ] = useState([])
    const [ loadingDetailRewards, setLoadingDetailRewards ] = useState(true)
    const [ detailRewards, setDetailRewards ] = useState()
    const [ userDataReward, setUserDataReward ] = useState({})
    const [ userDataDetail, setUserDataDetail ] = useState({})
    const [ refetchListReward, setRefetchListReward ] = useState(true)
    const [ openOutofstock, setOpenOutofstock ] = useState(false)

    const fetchListRewards = async() => {
        setLoadingRewards(true)

        try {
            const { data, status } = await getAllRewards()
            dispatch(setInvalidToken(status))
            // const { data } = dataRewards;
            // console.log(data);

            if(status === 200){
                getAllRewardsTrim(data)
            }
            
        } catch (error) {
            console.log(error.message)
            setListDataRewards([])
        } finally {
            setLoadingRewards(false);
            setRefetchListReward(false)
        }
    }

    const getAllRewardsTrim = (data) => {
        if(data.length > 0){
            setListDataRewards([...data])
        }
    }

    const fetchDetailRewards = async(reward_id) => {
        setLoadingDetailRewards(true)

        try {
            const { data, message, status } = await getDetailRewards(parseInt(reward_id))
            dispatch(setInvalidToken(status))
            // const { data } = dataRewards;
            // console.log(data);

            if(data.length > 0){
                setDetailRewards(data[0]);
                setIsOpenModalDetailRewards(true)
            } else {
                dispatch(setIsCopy(false))
                dispatch(setSnackMessage(t('feature.feature_rewards.anchor.main_content.late_claim')));
                dispatch(setIsOpenSnack(true));
                setRefetchListReward(true)
                dispatch(setSnackBarTime(5000))
            }
            
        } catch (error) {
            console.log(error.message)
            setDetailRewards([])
        } finally {
            setLoadingDetailRewards(false);
        }
    }

    const fetchUserProfileReward = async () => {
        setLoadingClickRedeem(true)

        try {
            const { data, status } = await getUserProfile()
            dispatch(setInvalidToken(status))
            setUserDataReward({
                userName: data.firstname+' '+data.lastname,
                userPosition: data.position,
                learningPoints: data.points,
                picture: data.picture,
                firstname: data.firstname,
                userId : data.id,
                is_supervisor: data.is_supervisor !== undefined && data.is_supervisor !== "" ? data.is_supervisor : 0
            })
            
            fetchUserDetailProfileDataReward(parseInt(data.id))
        } catch (error) {
            console.log(error.message)
            setUserDataReward({})
        }
    }

    const fetchUserDetailProfileDataReward = async(userid) => {
        try {
            const { data, status } = await detailProfile(userid)
            dispatch(setInvalidToken(status))
            setUserDataDetail({
                fullname: data.firstname+' '+data.lastname,
                email: data.email,
                learningPoints: data.points,
                picture: data.picture,
                picture_base64: data.picture_base64,
                firstname: data.firstname,
                userId : parseInt(data.id),
                username: data.username
            })
            handleCheckUsernameReward(data.username)
        } catch (error) {
            console.log(error.message)
            setUserDataDetail({})
        }
    }

    const handleCheckUsernameReward = async(username) => {
        
          const payload = {
            username : username,
            check_username_type: 'general',
            xlocalization: "EN",
            reward_id: parseInt(redeemRewardId)
          };
  
          try {
            const { data, status} = await checkUsernameReward({ data: payload });
            dispatch(setInvalidToken(status))
            if (status === 200) {
                if(Array.isArray(data) === true){
                    if(data.length === 0){
                        dispatch(setIsCopy(false));
                        dispatch(setSnackMessage(t('feature.feature_rewards.anchor.main_content.late_claim')));
                        dispatch(setIsOpenSnack(true));
                        setRefetchListReward(true)
                        dispatch(setSnackBarTime(5000));
                    }
                } else {
                    setExpiredDate(data.verification_code_expired_datetime);
                    setSendDate(data.verification_code_send_datetime);
                    setIsOpenModalVerif(true)
                }
            } else {
              alert("status not 200")
            }
          } catch(err) {
            console.log("Error check_username "+err.message)
          } finally {
            setIsOpenModalDetailRewards(false)
            setLoadingClickRedeem(false)
          }
      }

    useEffect(() => {
        if(refetchListReward === true) fetchListRewards()
    },[refetchListReward])

    return{
        loadingRewards,
        listDataRewards,
        fetchDetailRewards,
        loadingDetailRewards,
        detailRewards,
        fetchUserProfileReward,
        userDataReward,
        userDataDetail,
        setRefetchListReward,
        openOutofstock,
        setOpenOutofstock
    }
}

export default useActions