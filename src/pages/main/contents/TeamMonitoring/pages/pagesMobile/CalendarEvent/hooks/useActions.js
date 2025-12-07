import { useState, useEffect } from "react";
import {
  backgroundCard,
  ColorPrimary,
} from "../../../../../../../../config/constant/color/index";
import moment from "moment";
import "moment/dist/locale/id";
import {
  getEventCalendar,
  getEventDetail,
} from "../../../../../../../../api/repositories";
import { useDispatch, useSelector } from "react-redux";
import { setInvalidToken } from "../../../../../../../../redux/features/main/invalidTokenSlice";
import { detailEventPopup } from "../constant";

// for translate
import { useTranslation } from "react-i18next";

const defaultNullValue = "-";

const useActions = (
  currMonthRangeDate,
  modalDate,
  idEvent,
  isMobileVersion,
) => {
  const dispatch = useDispatch();
  const [loadingCal, setLoadingCal] = useState(false);
  const [dataCalRaw, setDataCalRaw] = useState([]);
  const [dataCal, setDataCal] = useState([]);
  const [loadingEventDetail, setLoadingEventDetail] = useState(false);
  const [dataEventDetail, setDataEventDetail] = useState();
  const [confirmUser, setConfirmUser] = useState([]);
  const [notConfirmUser, setNotConfirmUser] = useState([]);
  const [declineUser, setDeclineUser] = useState([]);

  const { t, i18n } = useTranslation();

  const localeDate = i18n.language === "en" ? "en" : "id";

  const fetchDataCal = async () => {
    setLoadingCal(true);

    const listDateRange = {};

    listDateRange.startFlagDate = moment(currMonthRangeDate.startStr).format(
      "YYYY-MM-DD",
    );
    listDateRange.endFlagDate = moment(currMonthRangeDate.endStr).format(
      "YYYY-MM-DD",
    );

    try {
      const { data, status } = await getEventCalendar(
        listDateRange.startFlagDate,
        listDateRange.endFlagDate,
      );
      dispatch(setInvalidToken(status));
      // const { data, status } = listProgram;
      if (status === 200) {
        setDataCalRaw(data);
        convertToCalendar(data);
      }
    } catch (err) {
      console.log("Error fetch Calender " + err);
      setDataCal([]);
    } finally {
      setLoadingCal(false);
    }
  };

  const convertToCalendar = (data) => {
    const cal = [].concat(
      ...data.map((dataItem) => {
        const newData = {};
        // const endDatePlusOne = moment(dataItem.end_date).add(1, "days");
        const endDatePlusOne = moment(dataItem.end_date);
        const endDatePlusOneStringFormat =
          moment(endDatePlusOne).format("YYYY-MM-DD");

        newData["id"] = dataItem.id;
        newData["title"] =
          dataItem.title !== null && dataItem.title !== ""
            ? dataItem.title
            : defaultNullValue;
        newData["start"] = dataItem.start_date;
        newData["end"] =
          dataItem.start_date !== dataItem.end_date
            ? endDatePlusOneStringFormat
            : dataItem.end_date;
        newData["color"] = isMobileVersion ? "transparent" : ColorPrimary;
        newData["textColor"] = backgroundCard;
        newData["borderColor"] = backgroundCard;

        return newData;
      }),
    );

    setDataCal(cal);
  };

  const fetchEventDetail = async (idEvent) => {
    // console.log("Fetch Event Detail id = "+idEvent)
    setLoadingEventDetail(true);

    try {
      const { data, status } = await getEventDetail(idEvent);
      dispatch(setInvalidToken(status));
      // const { data, status } = detailEventPopup;
      if (status === 200) {
        convertTimeEventDetail(data);
      }
    } catch (err) {
      console.log("Error fetch Event Detail " + err);
      setDataEventDetail(null);
    } finally {
      setLoadingEventDetail(false);
    }
  };

  const convertTimeEventDetail = (data) => {
    const eventDetailEdit = {
      ...data,
    };

    // edit Time row value
    if (eventDetailEdit.start_time !== "" && eventDetailEdit.end_time !== "") {
      const splitStart = eventDetailEdit.start_time.split(":"); // return 3 array separated by :
      const splitEnd = eventDetailEdit.end_time.split(":"); // return 3 array separated by :

      eventDetailEdit.time_range =
        splitStart[0] +
        ":" +
        splitStart[1] +
        " - " +
        splitEnd[0] +
        ":" +
        splitEnd[1];
    } else {
      eventDetailEdit.time_range = defaultNullValue;
    }

    // edit Date row value
    if (
      eventDetailEdit.start_date !== "" &&
      eventDetailEdit.end_date !== "" &&
      eventDetailEdit.start_date !== null &&
      eventDetailEdit.end_date !== null
    ) {
      const startDateString = moment(eventDetailEdit.start_date)
        .locale(localeDate)
        .format("DD MMMM YYYY");
      const endDateString = moment(eventDetailEdit.end_date)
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

      eventDetailEdit.date_range =
        startDateString !== endDateString
          ? startTgl +
            " " +
            startMonth +
            " " +
            startYear +
            " - " +
            endDateString
          : endDateString;
      // eventDetailEdit.date_range = startDateString+" - "+endDateString;

      // edit Duration row value
      const aDate = moment(eventDetailEdit.start_date);
      const bDate = moment(eventDetailEdit.end_date);
      eventDetailEdit.date_duration = Math.abs(aDate.diff(bDate, "days")) + 1;
    } else {
      // edit Date row value
      eventDetailEdit.date_range = defaultNullValue;

      // edit Duration row value
      eventDetailEdit.date_duration = defaultNullValue;
    }

    setDataEventDetail(eventDetailEdit);

    // extract members based on status
    let members = [...eventDetailEdit.members];
    let confirmUser = [];
    let notConfirmUser = [];
    let declineUser = [];

    for (var i = 0; i < members.length; i++) {
      if (members[i].status === "accepted") {
        confirmUser.push(members[i]);
      }
      if (members[i].status === "declined") {
        declineUser.push(members[i]);
      }
      if (members[i].status === "tentatively" || members[i].status === null) {
        notConfirmUser.push(members[i]);
      }
    }

    setConfirmUser([...confirmUser]);
    setNotConfirmUser([...notConfirmUser]);
    setDeclineUser([...declineUser]);
  };

  useEffect(() => {
    if (currMonthRangeDate !== null && currMonthRangeDate !== undefined)
      fetchDataCal();
  }, [currMonthRangeDate]);

  useEffect(() => {
    if (modalDate === true && idEvent !== 0) fetchEventDetail(idEvent);
  }, [modalDate]);

  return {
    loadingCal,
    dataCalRaw,
    dataCal,
    loadingEventDetail,
    dataEventDetail,
    confirmUser,
    notConfirmUser,
    declineUser,
  };
};

export default useActions;
