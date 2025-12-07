import { Progress } from "antd";

import {
  progressBarCircle,
  progressCompleteColor,
} from "../../../../../../../config/constant/color/index";

import styles from "./styles";

export const manipulateDataTable = (data) => {
  const result = [];

  for (let i = 0; i < data.length; i++) {
    result.push({
      key: i,
      nomor: i + 1,
      teammember: data[i].fullname,
      progression: (
        <>
          <Progress
            className="progress-table-selectedprogram"
            style={styles.paddingleft8}
            type="circle"
            strokeColor={progressBarCircle}
            success={{
              percent: data[i].progress,
              strokeColor:
                data[i].progress >= 100
                  ? progressCompleteColor
                  : progressBarCircle,
            }}
            percent={data[i].progress}
            format={() => data[i].progress + "%"}
            size={39}
          />
        </>
      ),
      role: `
                    ${data[i].role !== "" ? data[i].role : "-"}
                `,
      overdue: (
        <>
          {data[i].end_date !== undefined && data[i].end_date !== "" ? (
            data[i].days_left === "Overdue" ? (
              <>
                <span style={styles.colorRed}>{data[i].days_left}</span>
              </>
            ) : data[i].days_left === "-" ? (
              data[i].days_left
            ) : (
              <>{data[i].days_left} days left</>
            )
          ) : (
            "-"
          )}
        </>
      ),
      lastaccess: `${data[i].last_access}`,
      email: data[i].email,
      progress_number: data[i].progress,
    });
  }

  return result;
};

export const getColumns = (t) => {
  return [
    {
      title: "No.",
      dataIndex: "nomor",
      width: 80,
    },
    {
      title: t("feature.feature_tm.team_member"),
      dataIndex: "teammember",
    },
    {
      title: t("feature.feature_tm.progress"),
      dataIndex: "progression",
    },
    {
      title: t("feature.feature_tm.role"),
      dataIndex: "role",
      width: 220,
    },
    {
      title: "Overdue in a Month",
      dataIndex: "overdue",
      hidden: true,
    },
    {
      title: t("feature.feature_tm.last_access"),
      dataIndex: "lastaccess",
    },
    {
      title: "Email",
      dataIndex: "email",
      hidden: true,
    },
    {
      title: "Progress Number",
      dataIndex: "progress_number",
      hidden: true,
    },
  ].filter((item) => !item.hidden);
};
