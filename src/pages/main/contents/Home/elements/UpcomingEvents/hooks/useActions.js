import { useState, useEffect } from "react";
import moment from 'moment'
import 'moment/dist/locale/id'
import { useDispatch, useSelector } from 'react-redux'
import { setIsOpenModalUE, setEventDetailData } from '../../../../../../../redux/features/upcoming_events/upcomingEventsSlice'
import { getUserEvent, getDetailUserEvent } from '../../../../../../../api/repositories';
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'
import { eventsUser, detailEventUser } from "../constant";

// for translate
import { useTranslation } from 'react-i18next';

const defaultNullValue = "-"

const useActions = (eventsLoading, isEmptySetter) => {
    const { t, i18n } = useTranslation();
    const isOpenModalUE = useSelector((state) => state.upcoming_events.isOpenModalUE);
    const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
    const dispatch = useDispatch()

    const localeDate = i18n.language === 'en' ? 'en' : 'id';

    const [ loading, setLoading ] = useState(true);
    const [ dataListEventUser, setDataListEventUser ] = useState([])
    const [ loadingDetail, setLoadingDetail ] = useState(true);

    const fetchListEventUser = async() => {
        setLoading(true);

        try {
            const { data, status } = await getUserEvent();
            dispatch(setInvalidToken(status))
            // const { data, status } = eventsUser;
            if(status === 200){
                subsDate(data)
            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch List Upcoming Event User "+err)
            setDataListEventUser([])
        } finally {
            setLoading(false)
        }
    };

    const fetchDetailEventUser = async(idEvent) => {
        setLoadingDetail(true);
        console.log("fetch detail event")

        try {
            const { data, status } = await getDetailUserEvent(parseInt(idEvent));
            dispatch(setInvalidToken(status))
            // const { data, status } = detailEventUser;
            if(status === 200){
                subsDateDetailEvent(data)
            }
            // console.log(data)
        } catch (err) {
            console.log("Error fetch List Detail Upcoming Event User "+err)
            setDataListEventUser([])
        } finally {
            setLoadingDetail(false)
        }
    };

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
        
        // console.log(data.length)
        convertTime(subs)
    }

    const convertTime = (data) => {
        const cvt = [].concat(...data.filter((item) => {
            return item.tentative !== "declined" && item.tentative !== "" && item.tentative !== null;
        }).map((dataItem) => {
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

        eventsLoading === false && cvt.length < 1 ? isEmptySetter(true) : isEmptySetter(false)
        setDataListEventUser(cvt)
    }

    const subsDateDetailEvent = (data) => {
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

        // console.log(eventDetailEdit)
        dispatch(setEventDetailData({
            id:eventDetailEdit.id,
            title:eventDetailEdit.title,
            desc:eventDetailEdit.description,
            date_range:eventDetailEdit.date_range,
            time_range:eventDetailEdit.time_range,
            location:eventDetailEdit.location,
            speaker:eventDetailEdit.trainer,
            thumbnail:eventDetailEdit.thumbnail,
            is_tentative: eventDetailEdit.tentative === "tentatively" ? 1  : 0
        }))
        dispatch(setIsOpenModalUE(true))
    }


    useEffect(() => {
        if(eventsLoading === false) fetchListEventUser()
    }, [eventsLoading, reRenderMenu])


    return{
        loading,
        dataListEventUser,
        fetchDetailEventUser
    }
}

export default useActions