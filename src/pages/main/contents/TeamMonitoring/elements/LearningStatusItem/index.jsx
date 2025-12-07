import { List } from "antd";
import styles from "./styles";

// for translate
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Loader } from "../../../../../../components/Loader";

function LearningStatusItem({
  dataSource,
  isMobileVersion,
  onClick,
  dataCountMax,
  isTeamProfile,
  loading,
}) {
  const { t, i18n } = useTranslation();

  return (
    <List
      className="limit-list text-start w-100 list-team-learning-status"
      itemLayout="horizontal"
      dataSource={dataSource}
      loading={{
        spinning: loading,
        indicator: <Loader />,
      }}
      // loading={loading}
      size="medium"
      renderItem={(item, index) => {
        if (dataCountMax && index >= dataCountMax) return;

        return (
          <List.Item
            style={
              isMobileVersion
                ? {
                    margin: 0,
                  }
                : {}
            }
            key={index}
            data-id={index}
            id={`list-data-team-learning-status-teammonitoring`}
            onClick={() => {
              if (location.pathname === "/team-monitoring/team-profile") return;
              onClick(item);
            }}
            className={`${"learning-status"}`}
          >
            {!isTeamProfile ? (
              <List.Item.Meta
                className="align-items-center"
                description={
                  <div style={{ padding: "6px 0" }}>
                    <span
                      style={styles.fullname}
                      className="break-dots-first-line"
                    >
                      {item.fullname}
                    </span>
                    <div
                      style={isMobileVersion ? styles.size12 : styles.size14}
                    >
                      <span style={styles.totalOngoing}>
                        {item.total_ongoing}
                      </span>
                      <span style={styles.ongoingTitle}>
                        {t("feature.feature_tm.ongoing_program")}
                      </span>
                    </div>
                  </div>
                }
              />
            ) : (
              <Link
                to={`/team-monitoring/member/profile/${item.user_id}`}
                style={{ display: "block", width: "100%", padding: "6px 0" }}
                className="align-items-center"
              >
                <span style={styles.fullname}>{item.fullname}</span>
                <div style={isMobileVersion ? styles.size12 : styles.size14}>
                  <span
                    style={
                      isMobileVersion
                        ? styles.totalOngoingMobile
                        : styles.totalOngoing
                    }
                  >
                    {item.role}
                  </span>
                </div>
              </Link>
            )}
          </List.Item>
        );
      }}
    />
  );
}

export default LearningStatusItem;
