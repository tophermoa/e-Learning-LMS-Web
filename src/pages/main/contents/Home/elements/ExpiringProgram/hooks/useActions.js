import { useState, useEffect } from 'react'
import moment from 'moment'

const useActions = (expiringLoading, listJourneyExpiring, isEmptySetter) => {
    const [ expiringJourney, setExpiringJourney ] = useState([])
    const [ loading, setLoading ] = useState(true)

    const filterExpireProgram = (item) => {
        // Program must be not completed first
        const getAllProgramNotComplete = item.filter((journey) => 
            (journey.is_completed === 0)
            // (journey.total_course - journey.course_completed) !== 0 // course meaning 14 - 14 != 0 
        )

        // initiate moment js Now, today, and 30 days future
        let today = new Date()
        
        // count date start from tommorow
        // isBetween((today + 1), (31 - 1)) or 1 to 30
        // let Now = moment().format('YYYY-MM-DD')
        // let futureDate = new Date(new Date().setDate(today.getDate() + 31)); // plus 31 days because 30 Days left must included. < 31
        
        // count date start from today
        // isBetween((yesterday + 1), (30 - 1)) or 0 to 29
        let Now = moment().subtract(1, 'day').format('YYYY-MM-DD')
        let futureDate = new Date(new Date().setDate(today.getDate() + 30));

        // validate Range 30 days from now
        const validateRange = [].concat(...getAllProgramNotComplete.map((journeyItem) => {
            if(journeyItem.end_date_format_date !== "" && journeyItem.end_date_format_date !== "Expired" && journeyItem.end_date_format_date !== undefined){
                let itemEndDate = moment(journeyItem.end_date_format_date).format('YYYY-MM-DD')
                let momentFutureDate = moment(futureDate).format('YYYY-MM-DD')
    
                let compareDate = moment(itemEndDate, "YYYY-MM-DD");
                let startDate   = moment(Now, "YYYY-MM-DD");
                let endDate     = moment(momentFutureDate, "YYYY-MM-DD");
    
                // comparing date from 30 days from now
                if(compareDate.isBetween(startDate, endDate) !== false){
                    let thisDay = moment(Now, "YYYY-MM-DD");
                    let endDateDay = moment(itemEndDate, "YYYY-MM-DD");
                    let duration = moment.duration(thisDay.diff(endDateDay));

                    journeyItem.days_left = 0 - duration.asDays()
                    return journeyItem
                } else {
                    return []
                }
            } else {
                return []
            }
        })).sort((firstItem, secondItem) => firstItem.days_left - secondItem.days_left)
        // sorting from closest to farest days_left

        expiringLoading === false && validateRange.length < 1 ? isEmptySetter(true) : isEmptySetter(false)

        setExpiringJourney([...validateRange])
        setLoading(expiringLoading)
    }

    useEffect(() => {
        if(expiringLoading === false) filterExpireProgram(listJourneyExpiring)
    }, [expiringLoading])

    return{
        loading,
        expiringJourney
    }
}

export default useActions