import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setInvalidToken } from "../../../../../redux/features/main/invalidTokenSlice";
import { detailProfile } from "../../../../../api/repositories";
import { useLocation } from "react-router-dom";

const useActions = (userData, loading, isMobileVersion) => {
  const dispatch = useDispatch();
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [detailUser, setDetailUser] = useState([]);

  const { pathname } = useLocation();

  const fetchDetailProfile = async (e) => {
    try {
      const { status, data } = await detailProfile(e.userId);
      dispatch(setInvalidToken(status));
      if (status == 200) {
        setDetailUser(data);
      }
    } catch (err) {
      setDetailUser([]);
      // console.log(err);
    }
  };

  //comment dulu in tampilan dekstop
  // useEffect(() => {
  //   if (loading == false) {
  //     fetchDetailProfile(userData);
  //     setLoadingProfile(false);
  //   }
  // }, [loading]);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchDetailProfile(userData);
    setLoadingProfile(false);
  }, [pathname]);

  return {
    loadingProfile,
    detailUser,
  };
};

export default useActions;
