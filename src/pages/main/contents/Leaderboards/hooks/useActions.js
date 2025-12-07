import { useState, useEffect } from "react";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllLeaderboards,
  getAllEnrolledProgram,
} from "../../../../../api/repositories";
import { setInvalidToken } from "../../../../../redux/features/main/invalidTokenSlice";
import { leaderboardsData } from "../constant";
import { journeyEnrolledData } from "./constant";

const useActions = () => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.notification.userId);
  const profileUserData = useSelector(
    (state) => state.leaderboard.profileUserData,
  );

  const [loadingLeader, setLoadingLeader] = useState(true);
  const [dataColumnLeft, setDataColumnLeft] = useState([]);
  const [dataColumnRight, setDataColumnRight] = useState([]);
  const [dataTop3, setDataTop3] = useState([]);
  const [yourRank, setYourRank] = useState(null);
  const [optionJourney, setOptionJourney] = useState([]);
  const [defaultJourney, setDefaultJourney] = useState();
  const [loadingDpdProgram, setLoadingDpdProgram] = useState(true);
  const [jsonFilter, setJsonFilter] = useState({
    filtPro: null,
    filtOrg: null,
  });
  const [loadingAll, setLoadingAll] = useState(true);

  const fetchLeaderboards = async (id) => {
    setLoadingLeader(true);
    setLoadingAll(true);
    const payload = {
      journey_id: id,
      platform: "web",
    };

    try {
      const { data, status } = await getAllLeaderboards({ data: payload });
      dispatch(setInvalidToken(status));
      // const { data, status } = leaderboardsData;
      if (status === 200) {
        getToKnowFiltOrg(data);
      }
    } catch (error) {
      //   console.log(error.message);
      setDataColumnLeft([]);
      setDataColumnRight([]);
    } finally {
      setLoadingLeader(false);
      setLoadingAll(false);
      //   dispatch(setDataNewProgram([]));
    }
  };

  const fetchEnrolledProgram = async () => {
    setLoadingDpdProgram(true);
    try {
      const { data, status } = await getAllEnrolledProgram();
      dispatch(setInvalidToken(status));
      // const { data, status } = journeyEnrolledData;
      if (status === 200 && data.length > 0) {
        listOptionJourney(data);
      }
    } catch (error) {
      //   console.log(error.message);
      setOptionJourney([]);
    } finally {
      setLoadingDpdProgram(false);
    }
  };

  const listOptionJourney = (data) => {
    let twelveLastMonth = [];
    const currentDate = moment(new Date()).format("YYYY-MM-DD"); // not included today date
    const twelveBefore = moment()
      .subtract(12, "months")
      .startOf("month")
      .format("YYYY-MM-DD"); // not included date 1 (first date of the month)

    for (var i = 0; i < data.length; i++) {
      const dataDate = moment(data[i].enrolled_date).format("YYYY-MM-DD");

      let compareDate = moment(dataDate, "YYYY-MM-DD");
      let startDate = moment(twelveBefore, "YYYY-MM-DD");
      let endDate = moment(currentDate, "YYYY-MM-DD");

      // comment only for Prod LBS temporary
      // if(compareDate.isBetween(startDate, endDate) === true){
      //     twelveLastMonth.push(data[i])
      // }

      // all data push to twelveLastMonth inly for Prod LBS temporary
      twelveLastMonth.push(data[i]);
    }
    // console.log(twelveLastMonth)
    if (twelveLastMonth.length > 0) {
      const sorttwelve = [].concat(
        ...twelveLastMonth.sort((a, b) =>
          a.journey_name.localeCompare(b.journey_name),
        ),
      );
      setOptionJourney([...sorttwelve]);
      getDefaultProgram(sorttwelve);
    } else {
      setLoadingLeader(false);
      setLoadingAll(false);
    }
  };

  const getDefaultProgram = (listJourney) => {
    let isHasLastAccess = 0;

    for (var i = 0; i < listJourney.length; i++) {
      if (listJourney[i].last_access_journey !== "") {
        isHasLastAccess = 1;
      }
    }

    if (isHasLastAccess === 1) {
      // for last access program date
      const datesToBeChecked = listJourney;
      const dateToCheckFor = moment(new Date()).format("YYYY-MM-DD HH:mm:ss");

      // method get nearest datetime from last_access_journey to Now datetime
      let nearestDate;
      let cachedDiff = Infinity;
      datesToBeChecked.forEach((item) => {
        let diff = moment(dateToCheckFor).diff(
          moment(item.last_access_journey),
          "YYYY-MM-DD HH:mm:ss",
        );
        if (diff > 0 && diff < cachedDiff) {
          cachedDiff = diff;
          nearestDate = item;
        }
      });

      // console.log(nearestDate)
      setDefaultJourney(parseInt(nearestDate.journey_id));

      setJsonFilter((prevState) => {
        return {
          ...prevState,
          filtPro: parseInt(nearestDate.journey_id),
          filtOrg: "company",
        };
      });
    } else {
      // for program enrolled date
      const datesToBeCheckedProgram = listJourney;
      const dateToCheckForProgram = moment(new Date()).format(
        "YYYY-MM-DD HH:mm:ss",
      );

      // method get nearest datetime from enrolled_date to Now datetime
      let nearestDateProgram;
      let cachedDiffProgram = Infinity;
      datesToBeCheckedProgram.forEach((item) => {
        let diff = moment(dateToCheckForProgram).diff(
          moment(item.enrolled_date),
          "YYYY-MM-DD HH:mm:ss",
        );
        if (diff > 0 && diff < cachedDiffProgram) {
          cachedDiffProgram = diff;
          nearestDateProgram = item;
        }
      });

      // console.log(nearestDateProgram)
      setDefaultJourney(parseInt(nearestDateProgram.journey_id));

      setJsonFilter((prevState) => {
        return {
          ...prevState,
          filtPro: parseInt(nearestDateProgram.journey_id),
          filtOrg: "company",
        };
      });
    }
  };

  const getToKnowFiltOrg = (data) => {
    // console.log(data)

    // besok manipulate data disini agar boards dan currentny hanya balikin array sesuai filter Organization aja
    // bentukan json responny yg di manipulate harus sama persis ya
    let realData = JSON.parse(JSON.stringify(data));
    let dataFromReal = realData.boards.sort(
      (a, b) => parseInt(a.rank) - parseInt(b.rank),
    );
    realData.boards = [...dataFromReal];
    let responeData = JSON.parse(JSON.stringify(realData));
    const boardsData = [...data.boards];
    const currData = [...data.current];
    const totalData = data.total;

    const filorg = jsonFilter.filtOrg;

    // console.log(responeData);

    let paramBoards;
    let paramCurrent;
    switch (filorg) {
      case "sub_unit":
        paramBoards = boardsData.filter(
          (item) =>
            item.sub_unit.toLowerCase() ===
            profileUserData.sub_unit.toLowerCase(),
        );
        paramCurrent = currData.filter(
          (item) =>
            item.sub_unit.toLowerCase() ===
            profileUserData.sub_unit.toLowerCase(),
        );
        break;
      case "unit":
        paramBoards = boardsData.filter(
          (item) =>
            item.unit.toLowerCase() === profileUserData.unit.toLowerCase(),
        );
        paramCurrent = currData.filter(
          (item) =>
            item.unit.toLowerCase() === profileUserData.unit.toLowerCase(),
        );
        break;
      case "role":
        paramBoards = boardsData.filter(
          (item) =>
            item.role.toLowerCase() === profileUserData.role.toLowerCase(),
        );
        paramCurrent = currData.filter(
          (item) =>
            item.role.toLowerCase() === profileUserData.role.toLowerCase(),
        );
        break;
      case "company":
        paramBoards = [...boardsData];
        paramCurrent = [...currData];
        break;
      default:
        paramBoards = [...boards];
        paramCurrent = [...currData];
    }
    // console.log(paramBoards)

    let newBoards = [].concat(
      ...paramBoards.map((item, index) => {
        item.rank = index + 1;
        return item;
      }),
    );

    responeData.boards = [...newBoards];
    responeData.current = [...paramCurrent];

    // console.log(responeData);

    findMeRank(responeData);
  };

  const findMeRank = (data) => {
    let jsonme = {};
    let isFindOnBoards = 0;
    let newArr = [];
    let yourRank = 0;
    var objData = JSON.parse(JSON.stringify(data));

    for (var i = 0; i < objData.boards.length; i++) {
      if (parseInt(objData.boards[i].userid) === parseInt(userId)) {
        isFindOnBoards = 1;
        objData.boards[i].isyou = 1;
        setYourRank(objData.boards[i].rank);
        yourRank = objData.boards[i].rank;
        if (parseInt(objData.boards[i].rank) > 15) objData.boards[i].rank = 15;
        jsonme = objData.boards[i];
      } else {
        newArr.push(objData.boards[i]);
      }
    }

    if (isFindOnBoards === 0) {
      for (var l = 0; l < objData.current.length; l++) {
        if (parseInt(objData.current[l].userid) === parseInt(userId)) {
          objData.current[l].isyou = 1;
          setYourRank(objData.current[l].rank);
          yourRank = objData.current[l].rank;
          if (parseInt(objData.current[l].rank) > 15)
            objData.current[l].rank = 15;
          jsonme = objData.current[l];
        }
      }
    }

    if (yourRank > 15) {
      var val = 15;
      var index = newArr.findIndex(function (item, i) {
        return parseInt(item.rank) === val;
      });

      newArr[index] = jsonme;
    } else {
      newArr.push(jsonme);
    }
    getTop3(newArr);
  };

  const getTop3 = (data) => {
    var top3 = [];
    for (var i = 0; i < data.length; i++) {
      if (parseInt(data[i].rank) <= 3) {
        top3.push(data[i]);
      }
    }

    const resulttop3 = top3.sort((a, b) => parseInt(a.rank) - parseInt(b.rank));

    setDataTop3([...resulttop3]);
    // reset column left and column right first
    setDataColumnLeft([]);
    setDataColumnRight([]);

    if (data.length > 3) createLeftSect(data);
    if (data.length > 9) createRightSect(data);
  };

  const createLeftSect = (data) => {
    var leftsec = [];

    for (var i = 0; i < data.length; i++) {
      if (parseInt(data[i].rank) > 3 && parseInt(data[i].rank) < 10) {
        leftsec.push(data[i]);
      }
    }

    const leS = leftsec.sort((a, b) => parseInt(a.rank) - parseInt(b.rank));

    setDataColumnLeft([...leS]);
  };

  const createRightSect = (data) => {
    var rightsec = [];

    for (var i = 0; i < data.length; i++) {
      if (parseInt(data[i].rank) > 9 && parseInt(data[i].rank) < 16) {
        rightsec.push(data[i]);
      }
    }

    const riS = rightsec.sort((a, b) => parseInt(a.rank) - parseInt(b.rank));

    setDataColumnRight([...riS]);
  };

  useEffect(() => {
    if (userId !== null) fetchEnrolledProgram();
  }, [userId]);

  useEffect(() => {
    if (jsonFilter.filtPro !== null && jsonFilter.filtOrg !== null)
      fetchLeaderboards(jsonFilter.filtPro);
  }, [jsonFilter]);

  return {
    loadingLeader,
    dataColumnLeft,
    dataColumnRight,
    dataTop3,
    yourRank,
    optionJourney,
    defaultJourney,
    loadingDpdProgram,
    jsonFilter,
    setJsonFilter,
    loadingAll,
  };
};

export default useActions;
