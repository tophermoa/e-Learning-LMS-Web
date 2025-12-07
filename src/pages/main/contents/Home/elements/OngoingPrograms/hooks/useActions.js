import { useState, useEffect } from 'react'

const useActions = (onGoingProgramLoading, listJourneyDataOngoingProgram, isEmptySetter, listAllData) => {
    const [ ongoingJourney, setOngoingJourney ] = useState([])
    const [ totalOngoingJourney, setTotalOngoingJourney ] = useState(0)
    const [ totalOngoingJourneyCompleted, setTotalOngoingJourneyCompleted ] = useState(0)
    const [ loading, setLoading ] = useState(true)

    const filterJourney = (item) => {
        // sorting percentage based on Module Completed
        const countPercentageModules = (idJourney) => {
            // initiate count
            let m_completed = 0;
            let m_total_module = 0;

            // find journey that has same id with idJourney from listAllData Main 
            const selectedJourney = listAllData.find((dataJourney) =>
                (idJourney === parseInt(dataJourney.id))
            )
            
            // counting all completed module and total module for sorting
            selectedJourney.course.map((module) =>{
                m_completed += module.total_completed
                m_total_module += module.total_module
            })
            return (m_completed/m_total_module) * 100
        }
        
        
        // filter by is_completed not 1 and is_new 0
        const filterJourneyCondition = [].concat(...item.map((itemJourney) => {
            return itemJourney.is_new === 0 // already Entered module before
                    //&& itemJourney.total_course - itemJourney.course_completed !== 0 // meaning 14 - 14 != 0 
                    && itemJourney.is_completed !== 1 // journey must not complete
                    // && itemJourney.total_course - itemJourney.course_completed !== itemJourney.total_course // meaning 14 - 0 != 14
                    ? itemJourney : []
        })).sort((firstItem, secondItem) => countPercentageModules(secondItem.id) - countPercentageModules(firstItem.id))
        // sorting percentage based on Module Completed

        // get total Journey Completed from All Journey
        const journeyCompleted = item.filter((journey) =>
            ((journey.course_completed + journey.total_course) !== 0) // meaning for 0 + 0 != 0
            && (journey.course_completed === journey.total_course) // meaning 4 === 4
        )

        onGoingProgramLoading === false && filterJourneyCondition.length < 1 ? isEmptySetter(true) : isEmptySetter(false)
        
        setTotalOngoingJourneyCompleted(journeyCompleted.length)
        setTotalOngoingJourney(item.length) // length of All Journey
        setOngoingJourney([...filterJourneyCondition])
        setLoading(onGoingProgramLoading)
    }
    
    

    useEffect(() => {
        if(onGoingProgramLoading === false) filterJourney(listJourneyDataOngoingProgram)
    }, [onGoingProgramLoading])

    return{
        loading,
        totalOngoingJourneyCompleted,
        totalOngoingJourney,
        ongoingJourney
    }
}

export default useActions