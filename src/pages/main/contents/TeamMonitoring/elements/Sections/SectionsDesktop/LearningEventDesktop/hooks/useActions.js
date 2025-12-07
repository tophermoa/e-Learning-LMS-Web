import { useState, useEffect } from "react";
import moment from 'moment'
import 'moment/dist/locale/id'
import { useDispatch, useSelector } from 'react-redux'
import { getListEvent, getEventDetail } from '../../../../../../../../../api/repositories'
import { setInvalidToken } from '../../../../../../../../../redux/features/main/invalidTokenSlice'
import { listEvent } from "../constant";

// for translate
import { useTranslation } from 'react-i18next';

const useActions = (setIsEmptyEvent, stateLoad) => {
    const dispatch = useDispatch()
    const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
    const [ loadingListEvent, setLoadingListEvent ] = useState(false)
    const [ dataListEvent, setDataListEvent ] = useState([])

    
    const [ loadingEventDetail, setLoadingEventDetail ] = useState(false)
    const [ dataEventDetail, setDataEventDetail ] = useState()
    const [ confirmUser, setConfirmUser ] = useState([])
    const [ notConfirmUser, setNotConfirmUser ] = useState([])
    const [ declineUser, setDeclineUser ] = useState([])
    
    const { t, i18n } = useTranslation();

    // const localeDate = 'id'
    const localeDate = i18n.language === 'en' ? 'en' : 'id';

    const fetchListEvent = async() => {
        setLoadingListEvent(true);
        stateLoad.setStateLoadingEvent(true)


        try {
            const { data, status } = await getListEvent();
            dispatch(setInvalidToken(status))
            // const { data, status } = listEvent;
            if(status === 200){
                subsDate(data)
                setIsEmptyEvent(data.length > 0 ? false : true);
            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch List Event "+err)
            setDataListEvent([])
        } finally {
            setLoadingListEvent(false)
            stateLoad.setStateLoadingEvent(false)
        }
    };

    const fetchDetailEventUser = async(idEvent) => {
            setLoadingEventDetail(true);
            console.log("fetch detail event")
    
            try {
                const { data, status } = await getEventDetail(parseInt(idEvent));
                dispatch(setInvalidToken(status))
                
                if(status === 200){
                    convertTimeEventDetail(data)
                }
            } catch (err) {
                console.log("Error fetch Event Detail "+err)
                setDataEventDetail(null)
            } finally {
                setLoadingEventDetail(false)
            }
        };
        
        const convertTimeEventDetail = (data) => {
            const eventDetailEdit = {
                ...data
            }
            
            // edit Time row value
            if(eventDetailEdit.start_time !== "" && eventDetailEdit.end_time !== ""){
                const splitStart = eventDetailEdit.start_time.split(":") // return 3 array separated by :
                const splitEnd = eventDetailEdit.end_time.split(":") // return 3 array separated by :
    
                eventDetailEdit.time_range = splitStart[0]+":"+splitStart[1]+" - "+splitEnd[0]+":"+splitEnd[1]
            } else {
                eventDetailEdit.time_range = defaultNullValue
            }
                
            // edit Date row value
            if(eventDetailEdit.start_date !== "" && eventDetailEdit.end_date !== "" && eventDetailEdit.start_date !== null && eventDetailEdit.end_date !== null){
                const startDateString = moment(eventDetailEdit.start_date).locale(localeDate).format("DD MMMM YYYY")
                const endDateString = moment(eventDetailEdit.end_date).locale(localeDate).format("DD MMMM YYYY")
                
                const arrSplitStart = startDateString.split(" ")
                const arrSplitEnd = endDateString.split(" ")
    
                const startYear = arrSplitStart[2] === arrSplitEnd[2] ? "" : arrSplitStart[2]
                const startTgl = arrSplitStart[0]
                const startMonth = arrSplitStart[2] === arrSplitEnd[2] ? arrSplitStart[1] === arrSplitEnd[1] ? "" : arrSplitStart[1] : arrSplitStart[1]
    
                eventDetailEdit.date_range = startDateString !== endDateString ? startTgl+" "+startMonth+" "+startYear+" - "+endDateString
                    :
                    endDateString
                    ;
                // eventDetailEdit.date_range = startDateString+" - "+endDateString;
    
                // edit Duration row value
                const aDate = moment(eventDetailEdit.start_date)
                const bDate = moment(eventDetailEdit.end_date)
                eventDetailEdit.date_duration = Math.abs(aDate.diff(bDate, 'days'))+1
            } else {
                // edit Date row value
                eventDetailEdit.date_range = defaultNullValue
    
                // edit Duration row value
                eventDetailEdit.date_duration = defaultNullValue
            }
    
            setDataEventDetail(eventDetailEdit)
    
            // extract members based on status
            let members = [...eventDetailEdit.members]
            let confirmUser = []
            let notConfirmUser = []
            let declineUser = []
    
            for(var i=0;i<members.length;i++){
                if(members[i].status === "accepted"){
                    confirmUser.push(members[i])
                }
                if(members[i].status === "declined"){
                    declineUser.push(members[i])
                }
                if(members[i].status === "tentatively" || members[i].status === null){
                    notConfirmUser.push(members[i])
                }
            }
    
            setConfirmUser([...confirmUser]);
            setNotConfirmUser([...notConfirmUser]);
            setDeclineUser([...declineUser]);
        }

    const subsDate = (data) => {
        
        const subs = [].concat(...data.map((dataItem) => {

            if(dataItem.start_date !== "" && dataItem.end_date !== "" && dataItem.start_date !== null && dataItem.end_date !== null){
                const startDateString = moment(dataItem.start_date).locale(localeDate).format("DD MMMM YYYY")
                const endDateString = moment(dataItem.end_date).locale(localeDate).format("DD MMMM YYYY")
                
                const arrSplitStart = startDateString.split(" ")
                const arrSplitEnd = endDateString.split(" ")

                const startYear = arrSplitStart[2] === arrSplitEnd[2] ? "" : arrSplitStart[2]
                const startTgl = arrSplitStart[0]
                const startMonth = arrSplitStart[2] === arrSplitEnd[2] ? arrSplitStart[1] === arrSplitEnd[1] ? "" : arrSplitStart[1] : arrSplitStart[1]

                dataItem.date_range = startDateString !== endDateString ? startTgl+" "+startMonth+" "+startYear+" - "+endDateString
                    :
                    endDateString
                    ;
            } else {
                dataItem.date_range = "-"
            }
            return dataItem
        }))
        
        convertTime(subs)
    }

    const convertTime = (data) => {
        const cvt = [].concat(...data.map((dataItem) => {
            if(dataItem.start_time !== "" && dataItem.end_time !== ""){
                const splitStart = dataItem.start_time.split(":") // return 3 array separated by :
                const splitEnd = dataItem.end_time.split(":") // return 3 array separated by :

                dataItem.time_range = splitStart[0]+":"+splitStart[1]+" - "+splitEnd[0]+":"+splitEnd[1]
    
                return dataItem
            } else {
                dataItem.time_range = "-"
                return dataItem
            }
        }));
        
        setDataListEvent(cvt)
    }

    useEffect(() => {
        fetchListEvent()
    },[reRenderMenu])

    return{
        loadingListEvent,
        dataListEvent,
        fetchDetailEventUser,
        loadingEventDetail,
        dataEventDetail,
        confirmUser,
        notConfirmUser,
        declineUser
    }
}

export default useActions