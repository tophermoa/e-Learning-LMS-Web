import { useState, useEffect } from 'react'
import moment from 'moment'

const useActions = (newProgramsLoading, listJourneyDataNewPrograms, isEmptySetter) => {
    const [ newJourneys, setNewJourneys ] = useState([])
    const [ loading, setLoading ] = useState(true)

    // filter by state no module ever entered
    const filterNewProgram = (item) => {
        const noModulEverPlayed = item.filter((journey) => 
            (journey.is_new === 1)
        ).sort((a, b) => moment(a.enrollment_date, 'YYYY-MM-DD').diff(moment(b.enrollment_date, 'YYYY-MM-DD')))
        // sorting ascend by date

        newProgramsLoading === false && noModulEverPlayed.length < 1 ? isEmptySetter(true) : isEmptySetter(false)
        
        setNewJourneys([...noModulEverPlayed])
        setLoading(newProgramsLoading)
    }

    useEffect(() => {
        filterNewProgram(listJourneyDataNewPrograms)
    }, [newProgramsLoading])

    return{
        loading,
        newJourneys
    }
}

export default useActions