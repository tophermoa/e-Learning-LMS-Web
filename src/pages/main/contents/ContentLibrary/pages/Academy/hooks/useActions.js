import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getListProgramAcademy,
  getContentLibrary,
} from "../../../../../../../api/repositories";
import { setInvalidToken } from "../../../../../../../redux/features/main/invalidTokenSlice";

const useActions = (location) => {
  const dispatch = useDispatch();
  const [loadingListProgramAcademy, setLoadingListProgramAcademy] =
    useState(true);
  const [listProgramAcademyData, setListProgramAcademyData] = useState();
  const [loadingCLibrary, setLoadingCLibrary] = useState(true);
  const [cLibrary, setCLibrary] = useState();

  const arrId = location.pathname.split("/");
  const idAcademy = arrId[arrId.length - 1];

  const fetchListProgramAcademy = async () => {
    setLoadingListProgramAcademy(true);

    try {
      const { data, status } = await getListProgramAcademy(parseInt(idAcademy));
      dispatch(setInvalidToken(status));
      if (status === 200) {
        setListProgramAcademyData(data);
      }
      // console.log(data)
    } catch (err) {
      console.log("Error fetch List Program Academy " + err);
      setLoadingListProgramAcademy(false);
      setListProgramAcademyData(null);
    } finally {
      setLoadingListProgramAcademy(false);
    }
  };

  const fetchCLibrary = async () => {
    setLoadingCLibrary(true);

    try {
      const { data, status } = await getContentLibrary();
      dispatch(setInvalidToken(status));
      if (status === 200) {
        findCurrAcademy(data, idAcademy);
      }
      // console.log(data)
    } catch (err) {
      console.log("Error fetch Content Library Current " + err);
      setLoadingCLibrary(false);
      setCLibrary(null);
    } finally {
      setLoadingCLibrary(false);
    }
  };

  const findCurrAcademy = (data, idAcademy) => {
    const currAcademy = data.filter(
      (dataAcademy) => dataAcademy.id === parseInt(idAcademy),
    );

    setCLibrary(currAcademy[0]);
  };

  useEffect(() => {
    fetchListProgramAcademy();
    fetchCLibrary();
  }, []);

  return {
    loadingListProgramAcademy,
    loadingCLibrary,
    listProgramAcademyData,
    cLibrary,
  };
};

export default useActions;
