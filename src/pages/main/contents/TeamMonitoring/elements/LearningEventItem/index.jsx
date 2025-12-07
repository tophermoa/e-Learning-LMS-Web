import { Button, Card, Col, Image, List, Row } from "antd";

import { colorTextDesc } from "../../../../../../config/constant/color/index";
import IClock from "../../../../../../assets/images/custom_svgs/IClock";
import ic_membersevent_learningevent from "../../../../../../assets/images/svgs/ic_membersevent_learningevent.svg";

// for translate
import { useTranslation } from "react-i18next";

import styles from "./styles";

function LearningEventItem({ data, onClick, isMobileVersion }) {
  const { t } = useTranslation();

  const splitDateShowInitialMonth = (date) => {
    if (!date) return "";

    // Split by space, handle both "19   - 20 July 2025" and "19 July 2025"
    const parts = date.trim().split(/\s+/);

    if (parts.length === 5 && parts[1] === "-" && !isNaN(parts[0]) && !isNaN(parts[2]) && isNaN(parts[3])) {
      // Format: "19 - 20 July 2025"
      const start = parts[0];
      const end = parts[2];
      const month = parts[3].slice(0, 3);
      const year = parts[4];
      return `${start} - ${end} ${month} ${year}`;
    } else if (parts.length === 3 && !isNaN(parts[0]) && isNaN(parts[1]) && !isNaN(parts[2])) {
      // Format: "19 July 2025"
      const day = parts[0];
      const month = parts[1].slice(0, 3);
      const year = parts[2];
      return `${day} ${month} ${year}`;
    }
    return date;
  };

  return (
    <div
      onClick={() => {
        if (!isMobileVersion || !onClick) return;

        onClick(data?.id);
      }}
      style={{
        ...styles.flexStart,
        padding: "6px 0",
      }}
    >
      {/* <div style={styles.dateRange}>{data.date_range}</div> */}
      <div style={styles.dateRange}>{splitDateShowInitialMonth(data.date_range)}</div>
      <div style={styles.title} className="break-dots-second-line">
        {data.title}
      </div>
      <div style={styles.footerListWrapper}>
        <div style={styles.wrapperClock}>
          <div style={styles.margin6}>
            <IClock fill={colorTextDesc} width={12} height={12} />
          </div>
          <div style={styles.colorFooter}>{data.time_range}</div>
        </div>
        <div style={styles.wrapperMember}>
          <div style={styles.margin6flex}>
            <img
              src={ic_membersevent_learningevent}
              style={styles.sizeImgMember}
            />
          </div>
          <div style={styles.colorFooter}>
            {data.total_users} {t("feature.feature_tm.member")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearningEventItem;
