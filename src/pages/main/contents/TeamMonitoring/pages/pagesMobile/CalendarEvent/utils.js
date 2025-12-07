import moment from "moment";
import "moment/dist/locale/id";

export const subsDate = (data, i18n) => {
  const localeDate = i18n.language === "en" ? "en" : "id";

  const subs = [].concat(
    ...data.map((dataItem) => {
      if (
        dataItem.start_date !== "" &&
        dataItem.end_date !== "" &&
        dataItem.start_date !== null &&
        dataItem.end_date !== null
      ) {
        const startDateString = moment(dataItem.start_date)
          .locale(localeDate)
          .format("DD MMMM YYYY");
        const endDateString = moment(dataItem.end_date)
          .locale(localeDate)
          .format("DD MMMM YYYY");

        const arrSplitStart = startDateString.split(" ");
        const arrSplitEnd = endDateString.split(" ");

        const startYear =
          arrSplitStart[2] === arrSplitEnd[2] ? "" : arrSplitStart[2];
        const startTgl = arrSplitStart[0];
        const startMonth =
          arrSplitStart[2] === arrSplitEnd[2]
            ? arrSplitStart[1] === arrSplitEnd[1]
              ? ""
              : arrSplitStart[1]
            : arrSplitStart[1];

        dataItem.date_range =
          startDateString !== endDateString
            ? startTgl +
              " " +
              startMonth +
              " " +
              startYear +
              " - " +
              endDateString
            : endDateString;
      } else {
        dataItem.date_range = "-";
      }
      return dataItem;
    }),
  );

  return convertTime(subs);
};

const convertTime = (data) => {
  const cvt = [].concat(
    ...data.map((dataItem) => {
      if (dataItem.start_time !== "" && dataItem.end_time !== "") {
        const splitStart = dataItem.start_time.split(":"); // return 3 array separated by :
        const splitEnd = dataItem.end_time.split(":"); // return 3 array separated by :

        dataItem.time_range =
          splitStart[0] +
          ":" +
          splitStart[1] +
          " - " +
          splitEnd[0] +
          ":" +
          splitEnd[1];

        return dataItem;
      } else {
        dataItem.time_range = "-";
        return dataItem;
      }
    }),
  );

  return cvt;
};
