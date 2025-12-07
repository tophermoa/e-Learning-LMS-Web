import { useState, useEffect } from 'react'
import moment from 'moment'
import { alldata } from '../contant'

const useActions = (onGoingCourseLoading, listCourseOngoing, listJourneyOGC, isEmptySetter) => {
    const [ onGoingCourse, setonGoingCourse ] = useState([])
    const [ totalCourse, setTotalCourse ] = useState(0)
    const [ totalCourseCompleted, setTotalCourseCompleted ] = useState(0)
    const [ loading, setLoading ] = useState(true)

    // filter get only not complete and not new course (0 module played)
    const filterCourse = (item) => {
        
        
        // filtering course not complete; ex: not 4/4
        const filteringCourse = item.filter((courses) => 
            (courses.is_completed === 0) 
            && (courses.status === "on-going") // Module on current Course must be have Entered first
        )

        // get all Course that has been completed
        const courseCompleted = item.filter((course) =>
            (course.is_completed === 1) 
        )

        onGoingCourseLoading === false && filteringCourse.length < 1 ? isEmptySetter(true) : isEmptySetter(false)

        setTotalCourseCompleted(courseCompleted.length)
        setTotalCourse(listCourseOngoing.length)
        setonGoingCourse([...filteringCourse])
        setLoading(onGoingCourseLoading)
    }

    useEffect(() => {
        filterCourse(listCourseOngoing)
    }, [onGoingCourseLoading])

    return{
        loading,
        totalCourse,
        totalCourseCompleted,
        onGoingCourse
    }
}

export default useActions