import { useState, useEffect } from 'react';
import moment from 'moment'
import { useDispatch, useSelector } from 'react-redux'
import { getListCourseContentLibrary, getListModuleContentLibrary, getListModuleSupportContentLibrary, getContentLibrary } from '../../../../../../../api/repositories';
import { setInvalidToken } from '../../../../../../../redux/features/main/invalidTokenSlice'

const useActions = (mainState, loading, listJourney, courseId, checkModalQuit, activeKeys, prevKeys, refreshListModule, setRefreshListModule, setLoadingLM, setListModule, setListModuleSupport, setHiddenClick, reFetchLeftSection, setRefetchLeftSection, setDoneAppendListModule) => {

    const dispatch = useDispatch()
    const [journey, setJourney] = useState([]);
    const [ journeyId, setJourneyId ] = useState(0);
    const [lengthCourse, setLengthCourse] = useState();
    const [loadingLP, setLoadingLP] = useState(true);
    const [percentCompleteCourse, setPercentCompleteCourse] = useState();
    const [ collapsedItems, setCollapsedItems ] = useState([])
    const [ idContent, setIdContent ] = useState()

    const fetchDetailJourney = async() => {
        setLoadingLP(true);

        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])
        setIdContent(parseInt(arrId[3])) // set Id Content Library

        const modulePosition = arrId.indexOf('module')
        if(modulePosition > -1) setHiddenClick(parseInt(arrId[modulePosition + 1]))

        const supportPosition = arrId.indexOf('supporting')
        if(supportPosition > -1) setHiddenClick(parseInt(arrId[supportPosition + 1]))

        setJourneyId(currentId)

        try {
            const { data, status } = await getListCourseContentLibrary(parseInt(arrId[3]), currentId);
            dispatch(setInvalidToken(status))
            setJourney(data);
            setLengthCourse(data.courses.length);
            countPercentageCourses(data.courses);
            setCollapsedItems([...data.courses])
        } catch (err) {
            setJourney([]);
            setCollapsedItems([])
            setJourneyId(0)
            setLoadingLP(false);
        } finally {
            setLoadingLP(false);
        }
    };

    const countPercentageCourses = (data) => {
        let completeCourse = 0;
        data.map((v) => {
            if(v.is_completed == 1) {
                completeCourse++;
            }
        });
        const percent = data.length > 0 ? Math.round((completeCourse/data.length) * 100) : 0;
        setPercentCompleteCourse(percent);
    }


    const fetchDetailCourse = async() => {
        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])

        setLoadingLM(true)
        setDoneAppendListModule(false)

        try {
            const { data, status } = await getListModuleContentLibrary(parseInt(arrId[3]), currentId, courseId);
            dispatch(setInvalidToken(status))
            setListModule(data)
            mainState.setLastModule(data)

            // for Header title purpose set title Journey
            mainState.setAcademyNameHeader("PROGRAM_"+data.journey.name)
        } catch (err) {
            setListModule(null)
            setLoadingLM(false)
        } finally {
            fetchSupportingModule(parseInt(arrId[3]), currentId, courseId)
        }
    };

    const fetchSupportingModule = async(AcId, JId, CId) => {
        // console.log(JId, courseId)
        try {
            const { data, status } = await getListModuleSupportContentLibrary(AcId, JId, CId);
            dispatch(setInvalidToken(status))
            setListModuleSupport(data)
            mainState.setLastModuleSupport(data)
        } catch (err) {
            setListModuleSupport(null)
            setLoadingLM(false)
        } finally {
            setLoadingLM(false)
            setRefreshListModule(false)

            // only to get percentage Course completed and Modules Completed
            reFetchDetailJourney()
        }
    }

    
    // only to get percentage Course completed and Modules Completed
    const reFetchDetailJourney = async() => {

        const url = window.location.pathname;
        const arrId = url.split('/');
        const journeyIdPosition = arrId.indexOf('journey')
        const currentId = parseInt(arrId[journeyIdPosition + 1])

        try {
            const { data, status } = await getListCourseContentLibrary(parseInt(arrId[3]), currentId);
            dispatch(setInvalidToken(status))
            countPercentageCourses(data.courses);
            countEssentialCompleted(data.courses);
        } catch (err) {
            
        } finally {
            if(reFetchLeftSection === true) setRefetchLeftSection(false)
        }
    };

    const countEssentialCompleted = (data) => {
        document.querySelectorAll('.amount-module-completed').forEach((e, idx) => {
            e.innerHTML = data[idx].total_completed;
        })
    }

    const getAcademyData = async() => {
        const url = window.location.pathname;
        try {
            const { data, status } = await getContentLibrary();
            dispatch(setInvalidToken(status))
            if(status === 200){
                const arrPath = url.split("/");
                findAcademyTitle(data, parseInt(arrPath[3]));
            }
            // console.log(data)
        } catch (err) {
            console.log("Error get Academy Data "+err)
            
        } finally {
            
        }
    }

    const findAcademyTitle = (data, idAcademy) => {
        const currAcademy = data.filter((dataAcademy) => 
            (dataAcademy.id === parseInt(idAcademy))
        )

        mainState.setAcademyNameHeader("ACADEMY_"+currAcademy[0].name)
        mainState.setCurrAcademy(currAcademy[0].name)
    }

    useEffect(() => {
        if(loading === false) fetchDetailJourney();
        if(loading === false) getAcademyData() 
    }, [loading]);

    useEffect(() => {
        // fetch List Module and List Module Support if popupModalQuit Stream Scorm active and use on Page Stream Scorm
        // this fetch List Module and List Module Support used for if page reload on Page Stream Scorm
        if(checkModalQuit === true && activeKeys.length > 0 && parseInt(prevKeys[0]) !== parseInt(activeKeys[0]) && refreshListModule === true) fetchDetailCourse()
    },[checkModalQuit, activeKeys, refreshListModule])
    

    // refetch Left Section on Learning Pages
    useEffect(() => {
        if(reFetchLeftSection === true) fetchDetailCourse()
    },[reFetchLeftSection])

    return {
        journey,
        journeyId,
        lengthCourse,
        percentCompleteCourse,
        collapsedItems,
        loadingLP,
        setPercentCompleteCourse,
        idContent
    };
};

export default useActions;