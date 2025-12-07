import { useState, useEffect } from 'react';

const useActions = (loadingLP, allJourneyData, id) => {

    const [currJourneyData, setCurrJourneyData] = useState();
    const [ loadingJourney, setLoadingJourney ] = useState(true)

    // get one current Journey only
    const getCurrentJourneyAllData = () => {
        const selectedCurrJourney = allJourneyData.find((dataJourney) =>
            (id === parseInt(dataJourney.id))
        )

        setCurrJourneyData(selectedCurrJourney)
        setLoadingJourney(false)
    };

    useEffect(() => {
        if(loadingLP === false) getCurrentJourneyAllData()        
    },[loadingLP])

    return {
        currJourneyData,
        loadingJourney
    };
};

export default useActions;