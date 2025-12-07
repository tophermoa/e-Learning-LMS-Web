import React, { useState } from "react";
import { ConfigProvider, Row, Col } from "antd";
import HomeTitle from "../../../../components/HomeTitle";
import UserProfile from "./elements/userProfile/index";
import Certificate from "./elements/certificate";
import { useOutletContext } from "react-router-dom";
import { Loader } from "../../../../components/Loader";
import useActions from "./hooks/useActions";
import ProfilePDF from "../../../../components/ProfilePDF";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import FileSaver from "file-saver";
import baseUrl from "../../../../config/config";
import { getAccessToken } from "../../../../utils";

// import styles
import styles from "./styles";

// for translate
import { useTranslation } from "react-i18next";

const Profile = () => {
  const { t, i18n } = useTranslation();
  const localeLang = i18n.language === "en" ? "en" : "id";

  const [
    loading,
    userData,
    totalJourney,
    totalJourneyCompleted,
    allJourneyData,
    listJourney,
    listCourse,
    mainState,
  ] = useOutletContext();

  const {
    loadingProfile,
    detailUser,
    journey,
    achievements,
    certificate,
    handleChangePicture,
    additional,
  } = useActions(loading, userData, listJourney, mainState);

  const HomeTitleText = t("feature.feature_profile.header.profile");
  const [loadingExport, setLoadingExport] = useState(false);
  const [disableExport, setDisableExport] = useState(true);

  const handlePictureChange = (image) => {
    handleChangePicture(image);
  };

  const handleCapture = () => {
    setLoadingExport(true);
    const content = document.getElementById("export-content");
    if (content) {
      html2canvas(content, {
        dpi: 300,
        scale: 5,
        useCORS: true,
      })
        .then((canvas) => {
          //code for auto second page
          const imgWidth = 210;
          const pageHeight = 297;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          let heightLeft = imgHeight;
          let position = 0;
          heightLeft -= pageHeight;
          const doc = new jsPDF("p", "mm", [297, 210]);
          doc.addImage(
            canvas,
            "PNG",
            0,
            position,
            imgWidth,
            imgHeight,
            "",
            "FAST",
          );
          while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            doc.addPage();
            doc.addImage(
              canvas,
              "PNG",
              0,
              position,
              imgWidth,
              imgHeight,
              "",
              "FAST",
            );
            heightLeft -= pageHeight;
          }
          doc.save("profile.pdf");

          // const pdf = new jsPDF('p','mm',[297, 210]);
          // const imgData = canvas.toDataURL('image/png');
          // const imgWidth = pdf.internal.pageSize.getWidth();
          // const imgHeight = (canvas.height * imgWidth) / canvas.width;

          // pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
          // pdf.save('profile.pdf');
        })
        .then(() => {
          setLoadingExport(false);
        });
    }
  };
  
  const handleExportProfile = () => {
    setLoadingExport(true);
    let urlExportProfile = baseUrl+`/profile/export?token=${getAccessToken()}&lang=${localeLang}`
        
    FileSaver.saveAs(urlExportProfile);
    setLoadingExport(false);
  }

  return (
    <div style={styles.contentWrapper}>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: "Roboto",
          },
        }}
      >
        <Row align={"top"} style={styles.rowHomeTitle}>
          <HomeTitle textTitle={HomeTitleText} dynamic={false} />
        </Row>

        {loadingProfile ? (
          <Loader />
        ) : (
          <>
            <UserProfile
              userData={userData}
              detailUser={detailUser}
              handlePictureChange={handlePictureChange}
              handleCapture={handleExportProfile}
              loadingExport={loadingExport}
              disableExport={disableExport}
            />

            <Certificate
              achievements={achievements}
              journey={journey}
              additional={additional}
              certificate={certificate}
            />

            <div style={styles.exportWrapper}>
              <div id="export-content">
                <ProfilePDF
                  disableExport={disableExport}
                  setDisableExport={setDisableExport}
                  userData={userData}
                  detailUser={detailUser}
                  achievements={achievements}
                  certificate={certificate}
                  journey={journey}
                  additional={additional}
                />
              </div>
            </div>
          </>
        )}
      </ConfigProvider>
    </div>
  );
};

export default Profile;
