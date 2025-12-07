import { useState, useEffect } from 'react'
import moment from 'moment'

const useActions = (loading, listJourney) => {
    const [ catJourney, setCatJourney ] = useState([])
    const [ localJourney, setLocalJourney ] = useState([])
    const [ badgeNew, setBadgeNew ] = useState(false)
    const [ loadingMyL, setLoadingMyL ] = useState(true)
    const [ filterState, setFilterState ] = useState('')

    const categorialInitAllJourney = (item) => {

        const sortingAllJourney = [].concat(...item.map((itemJourney) => {
            // add badge if there is no course completed in current journey
            if(itemJourney.is_new === 1){
                itemJourney.badge_new = true
            }

            if(itemJourney.end_date_format_date !== "" && itemJourney.end_date_format_date !== "Expired" && itemJourney.end_date_format_date !== undefined){
                let today = new Date()
                // count date start from today
                // isBetween((yesterday + 1), (30 - 1)) or 0 to 29
                let Now = moment().subtract(1, 'day').format('YYYY-MM-DD')
                let futureDate = new Date(new Date().setDate(today.getDate() + 30));

                let itemEndDate = moment(itemJourney.end_date_format_date).format('YYYY-MM-DD')
                let momentFutureDate = moment(futureDate).format('YYYY-MM-DD')
    
                let targetDate = moment(itemEndDate, "YYYY-MM-DD");
                let startDate   = moment(Now, "YYYY-MM-DD");
                let endDate     = moment(momentFutureDate, "YYYY-MM-DD");

                // add range for sorting requirement
                let dayNow = moment(Now, "YYYY-MM-DD");
                let targeted = moment(itemEndDate, "YYYY-MM-DD");
                let durDay = moment.duration(dayNow.diff(targeted));

                itemJourney.range_days = 0 - durDay.asDays()
    
                // comparing date from 30 days from now
                if(targetDate.isBetween(startDate, endDate) !== false){
                    let thisDay = moment(Now, "YYYY-MM-DD");
                    let endDateDay = moment(itemEndDate, "YYYY-MM-DD");
                    let duration = moment.duration(thisDay.diff(endDateDay));

                    itemJourney.days_left = 0 - duration.asDays()
                    return itemJourney
                } else {
                    let isNow = moment().format('YYYY-MM-DD')
                    // validate Date from now to targeted End Date
                    if(moment(isNow).isAfter(itemEndDate) == true){ // if itemEndDate already passed         
                        itemJourney.days_left = "overdue"
                        return itemJourney 
                    } else {
                        return itemJourney
                    }
                }
            } else {
                return itemJourney
            }
        }))

        const OngoingCat = sortingAllJourney.filter((item) => 
            (item.is_new === 0 && item.is_completed === 0)
        )

        const NewCat = sortingAllJourney.filter((item) =>
            (item.is_new === 1 && item.is_completed === 0)
        )

        const FinishedCat = sortingAllJourney.filter((item) =>
            (item.is_new === 0 && item.is_completed === 1)
        ).sort((a, b) =>{
            return moment(a.completed_date).diff(b.completed_date);
        }).reverse()

        const All = [].concat(sortingJourney(OngoingCat), sortingJourney(NewCat), FinishedCat)

        setCatJourney([...All])
        setLocalJourney([...All])
        setLoadingMyL(loading)
    }

    const filterCategory = (category) => {
        setFilterState(category);
        
        switch (category) {
            case "ongoing":{
                const filtering = localJourney.filter((itemFilter) => 
                (itemFilter.is_new === 0 && itemFilter.is_completed === 0)
                )
                setCatJourney([...filtering])
            } break;
            case "new":{
                const filtering = localJourney.filter((itemFilter) => 
                    (itemFilter.is_new === 1 && itemFilter.is_completed === 0)
                )
                setCatJourney([...filtering])
            } break;
            case "finish":{
                const filtering = localJourney.filter((itemFilter) => 
                (itemFilter.is_new === 0 && itemFilter.is_completed === 1)
                )
                setCatJourney([...filtering])
            } break;
            default:
                setCatJourney([...localJourney])
        }
    }

    const sortingJourney = (arr) => {
        const currArrDaysLeft = arr.filter((item) =>
            (item.days_left !== null && item.days_left !== '' && item.days_left !== undefined && item.days_left !== 'overdue')
        ).sort((a, b) => a.days_left - b.days_left)

        const currArrOverdue = arr.filter((item) =>
            (item.days_left === 'overdue')
        ).sort((a, b) => a.range_days - b.range_days)

        const currArrNoDaysLeft = arr.filter((item) =>
            (item.days_left === null || item.days_left === '' || item.days_left === undefined)
        ).sort((a, b) => a.range_days - b.range_days)

        return [].concat(currArrOverdue, currArrDaysLeft, currArrNoDaysLeft)
    }

    useEffect(() => {
        categorialInitAllJourney(listJourney)
    }, [loading])

    return{
        loadingMyL,
        catJourney,
        filterCategory,
        filterState
    }
}

export default useActions