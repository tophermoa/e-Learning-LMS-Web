import React, { useState } from "react";
import { ConfigProvider } from "antd";
import UserMembersProfile from "./elements/userMembersProfile/index";
import Certificate from "./elements/certificate";
import { useOutletContext, useLocation } from "react-router-dom";
import { Loader } from "../../../../../../../../../components/Loader";
import useActions from "./hooks/useActions";

// import styles
import styles from './styles'

const MembersProfileDesktop = () => {

    const [
        loading,
        userData,
        totalJourney,
        totalJourneyCompleted,
        allJourneyData,
        listJourney,
        listCourse,
        mainState
    ] = useOutletContext();

    const location = useLocation();
    const arrsplit = location.pathname.split("/")
    const userid = arrsplit[arrsplit.length - 1]

    const {
        loadingProfile,
        detailUser,
        journey,
        achievements,
        certificate,
        additional,
        pointProgram,
        getPointProgramPopup,
        loadingPointProgram
    } = useActions(loading, userid);


    return (
        <div style={styles.contentWrapper}>
            <ConfigProvider theme={{
                    token:{
                        fontFamily: 'Roboto'
                    }
            }}>

                {
                    loadingProfile ? <Loader/> :
                    <>

                        <UserMembersProfile 
                            detailUser={detailUser}/>

                        <Certificate 
                            achievements={achievements}
                            journey={journey}
                            certificate={certificate}
                            additional={additional}
                            pointProgram={pointProgram}
                            getPointProgramPopup={getPointProgramPopup}
                            loadingPointProgram={loadingPointProgram}
                            />

                        
                    </>
                }
            </ConfigProvider>
        </div>
    )
}

export default MembersProfileDesktop;