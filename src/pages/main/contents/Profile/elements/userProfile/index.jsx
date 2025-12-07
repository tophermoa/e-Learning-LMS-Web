import React, { useState, useEffect, useRef } from "react";
import {
  Avatar,
  Button,
  Col,
  ConfigProvider,
  Divider,
  Row,
  Skeleton,
} from "antd";
import { CameraFilled, ExportOutlined } from "@ant-design/icons";
import { colorBackgroundPhotoProfileUser } from "../../../../../../config/constant/color";

// import styles
import styles from "./styles";
import moment from "moment";
import "moment/dist/locale/id";

// for translate
import { useTranslation } from "react-i18next";

const UserProfile = ({
  userData,
  detailUser,
  handlePictureChange,
  handleCapture,
  loadingExport,
  disableExport,
}) => {
  console.log("disableExport", disableExport);
  const { t, i18n } = useTranslation();
  const fileInputRef = useRef(null);

  const localeDate = i18n.language === "en" ? "en" : "id";

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    handlePictureChange(selectedFile);
  };

  return (
    <ConfigProvider
      theme={{
        token: styles.themeToken,
      }}
    >
      <div style={styles.contentWrapper}>
        <Row align={"middle"} justify={"space-between"}>
          <Col>
            <Row>
              <Col onClick={handleButtonClick}>
                {userData.userName === undefined ? (
                  <>
                    <Skeleton.Avatar active size={78} />
                  </>
                ) : (
                  <>
                    <Avatar
                      size={78}
                      src={userData.picture}
                      style={{
                        backgroundColor: colorBackgroundPhotoProfileUser,
                        fontSize: "32px",
                        fontWeight: "500",
                        cursor: "pointer",
                        border: "none",
                      }}
                    >
                      {userData.firstname &&
                        Array.from(userData.firstname)[0].toUpperCase()}
                    </Avatar>
                  </>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  style={styles.displayNone}
                  onChange={handleFileChange}
                  id="id-upload-user-profile"
                />
                <Button
                  style={styles.buttonCamera}
                  icon={<CameraFilled style={styles.iconCamera} />}
                  id="btn-upload-user-profile"
                />
              </Col>

              <Col style={styles.specProfile}>
                <div style={styles.userFullname}>{userData.userName}</div>
                <Row>
                  <Col style={styles.colRole}>
                    <div>{t("feature.feature_profile.header.role")}</div>
                    <div style={styles.valuePosition}>
                      {userData.userPosition == ""
                        ? "-"
                        : userData.userPosition}
                    </div>
                  </Col>

                  <Divider type="vertical" style={styles.heightAuto} />

                  <Col style={styles.marginLeftRight}>
                    <div>{t("feature.feature_profile.header.username")}</div>
                    <div style={styles.valuePosition}>
                      {userData?.userUsername == "" ? "-" : userData?.userUsername}
                    </div>
                  </Col>

                  <Divider type="vertical" style={styles.heightAuto} />

                  <Col style={styles.marginLeftRight}>
                    <div>
                      {t("feature.feature_profile.header.registered_on")}
                    </div>
                    <div style={styles.valuePosition}>
                      {userData?.created_at ? moment(userData.created_at)
                        .locale(localeDate)
                        .format("DD MMMM YYYY") : "-"}
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Col>

          <Col>
            <Button
              className={`btn btn-secondary ${
                disableExport == true ? "disabled" : ""
              }`}
              icon={<ExportOutlined style={{ marginRight: 5.5 }} />}
              onClick={handleCapture}
              id="btn-export-profile-user-profile"
              style={styles.buttonExportStyle}
              loading={loadingExport}
            >
              {t("feature.feature_profile.header.export_profile")}
            </Button>
          </Col>
        </Row>
      </div>
    </ConfigProvider>
  );
};

export default UserProfile;
