import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getTeamStatus } from "../../../../../../../../../api/repositories";
import { setInvalidToken } from "../../../../../../../../../redux/features/main/invalidTokenSlice";

import { listLearning } from "../constant";

const useActions = (setIsEmptyStatus, stateLoad, isMobileVersion) => {
  const dispatch = useDispatch();
  const [loadingTeamLearningStatus, setLoadingTeamLearningStatus] =
    useState(false);
  const [dataLearningStatus, setDataLearningStatus] = useState([]);
  const [totalData, setTotalData] = useState(0);
  const [indexScrollLS, setIndexScrollLS] = useState(0);

  const fetchTeamLearningStatus = async () => {
    if (dataLearningStatus.length <= 0) setLoadingTeamLearningStatus(true);
    if (dataLearningStatus.length <= 0)
      stateLoad.setStateLoadingLearningStatus(true);

    try {
      // const { data, status } = listLearning;
      // const { data, status } = await getTeamStatus(indexScrollLS);
      const { data, status } = await getTeamStatus({}, isMobileVersion);

      dispatch(setInvalidToken(status));
      if (status === 200) {
        // pagination by FE

        if (isMobileVersion) {
          trimData(data);
          setTotalData(data.length);
          setIsEmptyStatus(data.length > 0 ? false : true);
        } else {
          trimData(data.teams);
          setTotalData(data.total_ongoing);
          setIsEmptyStatus(data.teams.length > 0 ? false : true);
        }
      }
    } catch (err) {
      console.log("Error fetch Team Learning " + err);
      setDataLearningStatus([]);
    } finally {
      if (dataLearningStatus.length <= 0) setLoadingTeamLearningStatus(false);
      if (dataLearningStatus.length <= 0)
        stateLoad.setStateLoadingLearningStatus(false);
    }
  };

  const trimData = (data) => {
    // pagination by FE
    const copyCat = [...data];
    const dataSort = copyCat.sort(
      (first, second) => second.total_ongoing - first.total_ongoing,
    );
    const sizePage = 12;
    const trimming = dataSort.splice(indexScrollLS, sizePage);

    // append Data
    setDataLearningStatus([...dataLearningStatus, ...trimming]);
  };

  useEffect(() => {
    fetchTeamLearningStatus();
  }, [indexScrollLS]);

  return {
    loadingTeamLearningStatus,
    dataLearningStatus,
    totalData,
    indexScrollLS,
    setIndexScrollLS,
  };
};

export default useActions;
