import {useState, useEffect} from 'react'
import { detailProfile, getAchievementsById, getCertificateById, selectedPrograms, getAdditional } from '../../../../../../../../../../api/repositories';
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { setInvalidToken } from '../../../../../../../../../../redux/features/main/invalidTokenSlice'
import { additional } from '../constant_additional'

const useActions = (loading, userid) => {
    const dispatch = useDispatch()
    const [loadingProfile, setLoadingProfile] = useState(true);
    const [detailUser, setDetailUser] = useState([]);
    const [journey, setJourney] = useState([]);
    const [achievements, setAchievements] = useState([]);
    const [certificate, setCertificate] = useState([]);
    const [additional, setAdditional] = useState([]);
    const [loadingCertif, setLoadingCertif] = useState(true);
    const [loadingAchievement, setLoadingAchievement] = useState(true);
    const [loadingAdditional, setLoadingAdditional] = useState(true);
    const [loadingDetail, setLoadingDetail] = useState(true);
    const [loadingJourney, setLoadingJourney] = useState(true);
    const [ pointProgram, setPointProgram ] = useState(0);
    const [ loadingPointProgram, setLoadingPointProgram ] = useState(true)

    const fetchDetailProfile = async(e) => {
        try {
            const {status, data} = await detailProfile(parseInt(e));
            dispatch(setInvalidToken(status))
            if(status == 200) {
                setDetailUser(data);
            }
        } catch(err) {
            console.log(err)
        } finally {
            setLoadingDetail(false);
        }
    }

    const getPointProgramPopup = async(id) => {
        setLoadingPointProgram(true)
        try {
            const {status, data} = await selectedPrograms(`?journey_id=${id}`);
            dispatch(setInvalidToken(status))
            if(status == 200) {
                findUserProgram(data)
            }
        } catch(err) {
            console.log(err)
            setPointProgram(0)
            setLoadingPointProgram(false)
        } finally {
        }
    }

    const findUserProgram = (data) => {
        const url = window.location.pathname;
        const arrId = url.split('/');

        const currArr = data.find((item) => item.user_id === parseInt(arrId[arrId.length - 1]))

        setPointProgram(currArr.journeys[0].point)
        setLoadingPointProgram(false)
    }


    const fetchListAchievements = async(e) => {
        try {
            const { status, data } = await getAchievementsById(parseInt(e));
            dispatch(setInvalidToken(status))
            if(status == 200) {
                setAchievements(data)
            }
        } catch(err) {
            console.log(err)
        } finally {
            setLoadingAchievement(false);
            fetchAdditional(userid);
        }
    }

    const fetchListCertificates = async(e) => {
        try {
            const { status, data } = await getCertificateById(parseInt(e)); 
            dispatch(setInvalidToken(status))
            if(status == 200) {
                const filterCertif = sortCertificate(data);
                setCertificate(filterCertif);
            }
        } catch(err) {
            console.log(err);
        } finally {
            setLoadingCertif(false);
        }
    }

    const sortCertificate = (data) => {
        return [].concat(...data.map(({certificates}) => certificates || []))
    }

    const filterJourney = (data) => {
        const getCurrUser = data.find((item) =>
            (item.user_id === parseInt(userid))
        )

        const FinishedProg = getCurrUser.journeys.filter((item) =>
            (item.is_completed === 1)
        )

        setJourney([...FinishedProg]);
        setLoadingJourney(false);
    }

    const fetchAllUserFromApiSelectedProgram = async() => {
        
        
        try {
            const { data, status } = await selectedPrograms("");
            dispatch(setInvalidToken(status))
            
            if(status === 200){
                filterJourney(data)
            } else {
                console.log("Fetch List Program Members Profile not return 200")
            }
        } catch (err) {
            console.log("Error fetch List Program Members Profile "+err)
            
        } finally {
            
        }
    }

    const fetchAdditional = async(e) => {
        try {
            const { status, data } = await getAdditional(parseInt(e));
            dispatch(setInvalidToken(status))
            if(status == 200) {
                setAdditional(data)
                // setAdditional([])
            }
        } catch(err) {
            console.log(err)
        } finally {
            setLoadingAdditional(false);
        }
    }

    useEffect(() => {
        if(loading == false) {
            fetchListCertificates(userid);
            fetchDetailProfile(userid);
            fetchListAchievements(userid);
            // fetchAdditional(userid);
            fetchAllUserFromApiSelectedProgram();
        }
    }, [loading]);

    useEffect(() => {
        if(loadingDetail==false && loadingCertif==false && loadingAchievement==false && loadingJourney==false && loadingAdditional==false) {
            setLoadingProfile(false);
        }
    }, [loadingDetail, loadingCertif, loadingAchievement, loadingJourney, loadingAdditional]);

    return {
        loadingProfile,
        detailUser,
        journey,
        achievements,
        certificate,
        additional,
        pointProgram,
        getPointProgramPopup,
        loadingPointProgram
    }

}

export default useActions;