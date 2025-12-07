import { Avatar, Col, ConfigProvider, Divider, Row, Skeleton } from "antd";
import { colorBackgroundPhotoProfileUser } from "../../../../../../../../../../../config/constant/color/index";

// import styles
import styles from "./styles";
import moment from "moment";

// for translate
import { useTranslation } from "react-i18next";

const UserMembersProfile = ({ detailUser, isMobileVersion }) => {
  const { t, i18n } = useTranslation();

  const localeDate = i18n.language === "en" ? "en" : "id";

  return (
    <ConfigProvider
      theme={{
        token: styles.themeToken,
      }}
    >
      <div style={styles.contentWrapper(isMobileVersion)}>
        <Row align={"middle"} justify={"space-between"}>
          <Col>
            <Row>
              <Col
                span={isMobileVersion ? 24 : "none"}
                style={
                  isMobileVersion
                    ? {
                        display: "flex",
                        gap: 6,
                        alignItems: "center",
                        marginBottom: 12,
                      }
                    : {}
                }
              >
                <div>
                  {detailUser.username === undefined ? (
                    <>
                      <Skeleton.Avatar active size={78} />
                    </>
                  ) : (
                    <>
                      <Avatar
                        size={78}
                        src={detailUser.picture}
                        style={styles.avatarStyle}
                      >
                        {detailUser.firstname &&
                          Array.from(detailUser.firstname)[0].toUpperCase()}
                      </Avatar>
                    </>
                  )}
                </div>

                {isMobileVersion && (
                  <div>
                    <div style={styles.userFullname(isMobileVersion)}>
                      {detailUser.firstname} {detailUser.lastname}
                    </div>

                    <div style={styles.valuePosition(isMobileVersion)}>
                      {detailUser.position == "" ? "-" : detailUser.position}
                    </div>
                  </div>
                )}
              </Col>

              <Col style={styles.specProfile(isMobileVersion)}>
                {!isMobileVersion && (
                  <div style={styles.userFullname(isMobileVersion)}>
                    {detailUser.firstname} {detailUser.lastname}
                  </div>
                )}

                <Row style={isMobileVersion ? { width: "100%" } : {}}>
                  {!isMobileVersion && (
                    <>
                      <Col style={styles.colRole}>
                        <div>{t("feature.feature_tm.role")}</div>
                        <div style={styles.valuePosition(isMobileVersion)}>
                          {detailUser.position == ""
                            ? "-"
                            : detailUser.position}
                        </div>
                      </Col>

                      <Divider type="vertical" style={styles.heightAuto} />
                    </>
                  )}

                  <Col
                    span={isMobileVersion ? 12 : "none"}
                    style={styles.marginLeftRight(isMobileVersion)}
                  >
                    <div style={isMobileVersion ? { fontSize: 12 } : {}}>
                      {t("feature.feature_tm.username")}
                    </div>
                    <div style={styles.valuePosition(isMobileVersion)}>
                      {detailUser.username == "" ? "-" : detailUser.username}
                    </div>
                  </Col>

                  {!isMobileVersion && (
                    <Divider type="vertical" style={styles.heightAuto} />
                  )}

                  <Col
                    span={isMobileVersion ? 12 : "none"}
                    style={styles.marginLeftRight(isMobileVersion)}
                  >
                    <div style={isMobileVersion ? { fontSize: 12 } : {}}>
                      {t("feature.feature_tm.registered_on")}
                    </div>
                    <div style={styles.valuePosition(isMobileVersion)}>
                      {detailUser?.created_at ? moment(detailUser.created_at)
                        .locale(localeDate)
                        .format("DD MMMM YYYY") : "-"}
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </ConfigProvider>
  );
};

export default UserMembersProfile;
