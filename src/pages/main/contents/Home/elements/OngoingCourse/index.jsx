import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation } from "swiper/modules";
import { Loader } from "../../../../../../components/Loader";
import { RiseOutlined, RightOutlined, LeftOutlined } from "@ant-design/icons";
import { Col, Row, Card, Space, Progress, Button, Image } from "antd";
import useActions from "./hooks/useActions";

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";

import { progressBarLine } from "../../../../../../config/constant/color/index";

// for translate
import { useTranslation } from "react-i18next";

// import styles
import styles from "./styles";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";

const OngoingCourse = ({
  onGoingCourseLoading,
  listCourseOngoing,
  listJourneyOGC,
  isEmptySetter,
}) => {
  const { t, i18n } = useTranslation();

  const [swiperOn, setSwiperOn] = useState(true);
  const [checkState, setCheckState] = useState();
  const { loading, totalCourse, totalCourseCompleted, onGoingCourse } =
    useActions(
      onGoingCourseLoading,
      listCourseOngoing,
      listJourneyOGC,
      isEmptySetter,
    );
  const refCard = useRef(null);
  const refSwiperItem = useRef(null);

  var btnPrev = document.querySelector("#id-btn-prev-ongoingcourse");
  var btnNext = document.querySelector("#id-btn-next-ongoingcourse");

  const percentageProgress = (moduleCompleted, totalModule) => {
    return (moduleCompleted / totalModule) * 100;
  };

  const swiperStyle = {
    margin: 0,
    height: "100%",
    maxWidth: "166px",
    color: "#fff",
    lineHeight: "normal",
    textAlign: "center",
  };

  // check swiper js must implement or not
  const checkWidthCard = (a, b, status) => {
    // if width child item + margin-right * total onGoingCourse < parent Card
    if (onGoingCourse.length * (b.offsetWidth + 20) < a.offsetWidth) {
      setSwiperOn(false);
    } else {
      if (status === "init-collapsed")
        btnNext.setAttribute("activestate", "true");
      setSwiperOn(true);
    }
  };

  const SwiperChildComp = ({ item, index }) => (
    <Row ref={refSwiperItem} style={styles.rowSwiperChildComp}>
      <Space direction="vertical">
        <div style={styles.wrapperImageThumbnail}>
          <Image
            preview={false}
            width={166}
            height={114}
            style={styles.imageThumbnail}
            src={item.thumbnail}
            fallback={defaultImage}
            alt="OnGoing Course"
          />
        </div>
        <div className="title-course" style={styles.wrapTitleCourse}>
          <div
            className="center-vertically-and-horizontally break-dots-second-line"
            style={styles.titleCourse}
          >
            {item.name}
          </div>
        </div>
        <div className="title-program" style={styles.titleProgram}>
          {item.journey_name}
        </div>
        <div className="progress-bar-module">
          <Progress
            percent={percentageProgress(
              item.total_completed,
              item.total_module,
            )}
            format={() => `${item.total_completed}/${item.total_module}`}
            type="line"
            strokeColor={progressBarLine}
          />
        </div>
        <div>
          <Link
            to={`/my-learning-journey/journey/${item.journey_id}/course/${item.id}`}
            data-index={index}
            name="btn-continue-ongoing-course-home"
          >
            <Button className="btn-primary" block style={styles.buttonContinue}>
              {t("feature.home.main_content.continue")}
            </Button>
          </Link>
        </div>
      </Space>
    </Row>
  );

  const onSwiperMove = () => {
    if (btnPrev.getAttribute("activestate") === "false")
      btnPrev.setAttribute("activestate", "true");
    if (btnNext.getAttribute("activestate") === "false")
      btnNext.setAttribute("activestate", "true");
    btnPrev.classList.remove("btn-swiper-disabled");
  };

  const handleReachBeginning = () => {
    var intrBtnPrev = setInterval(() => {
      if (btnPrev.classList.contains("swiper-button-disabled")) {
        btnPrev.setAttribute("activestate", "false");
        btnNext.setAttribute("activestate", "true");
        btnNext.classList.remove("btn-swiper-disabled");
        clearInterval(intrBtnPrev);
      }
    }, 100);
  };

  const handleReachEnd = () => {
    var intrBtnNext = setInterval(() => {
      if (btnNext.classList.contains("swiper-button-disabled")) {
        btnNext.setAttribute("activestate", "false");
        btnPrev.setAttribute("activestate", "true");
        btnPrev.classList.remove("btn-swiper-disabled");
        clearInterval(intrBtnNext);
      }
    });
  };

  const getMutation = () => {
    // define the target node
    var targetNode = document.querySelector("#arrow-collapsed");

    const config = { attributes: true, attributeOldValue: true };

    // callback function
    const callback = function (mutationsList, observer) {
      if (
        targetNode.classList.contains("show-menu") === true &&
        targetNode.classList.contains("ant-tooltip-open") === false
      ) {
        setCheckState(true);
      }

      if (
        targetNode.classList.contains("hide-menu") === true &&
        targetNode.classList.contains("ant-tooltip-open") === false
      ) {
        setCheckState(false);
      }
    };

    // Create observer instance
    const observer = new MutationObserver(callback);
    observer.observe(targetNode, config);
  };

  useEffect(() => {
    if (refCard.current !== null && refSwiperItem.current !== null)
      checkWidthCard(refCard.current, refSwiperItem.current, "init-first");
  }, [refCard.current, refSwiperItem.current]);

  useEffect(() => {
    setTimeout(() => {
      if (
        checkState !== null &&
        checkState !== undefined &&
        refCard.current !== null &&
        refSwiperItem.current !== null
      )
        checkWidthCard(
          refCard.current,
          refSwiperItem.current,
          "init-collapsed",
        );
    }, 250);
  }, [checkState]);

  useEffect(() => {
    if (!loading) {
      getMutation();
    }
  }, []);

  return (
    <Card
      style={styles.cardStyle}
      bordered={false}
      bodyStyle={styles.cardBodyStyle}
      ref={refCard}
    >
      <Row align={"middle"} style={styles.rowTitleCard}>
        <Col span={18} style={styles.colTitleCard}>
          <div style={styles.titleOngoingCourse}>
            {t("feature.home.main_content.ongoing_course")}
          </div>
          {/* <div style={{fontSize:"14px",marginLeft:"15px",color:textTitleDesc,fontWeight:"500"}}>
                        <RiseOutlined style={{color:ColorPrimary}} /> {totalCourseCompleted}/{totalCourse} Course Completed
                    </div> */}
        </Col>
        <Col span={6} style={{ visibility: swiperOn ? "visible" : "hidden" }}>
          <Row style={styles.rowButtonArrow}>
            <Space size={"middle"}>
              <Col span={2}>
                <div
                  style={styles.prevButtonCourse}
                  id="id-btn-prev-ongoingcourse"
                  className="swiper-button btn-prev-ongoingcourse btn-swiper-disabled"
                  name="btn-swiper-prev-ongoing-course-home"
                >
                  <LeftOutlined />
                </div>
              </Col>
              <Col span={2}>
                <div
                  style={styles.nextButtonCourse}
                  id="id-btn-next-ongoingcourse"
                  className="swiper-button btn-next-ongoingcourse"
                  name="btn-swiper-next-ongoing-course-home"
                >
                  <RightOutlined />
                </div>
              </Col>
            </Space>
          </Row>
        </Col>
      </Row>
      <Row
        justify={"start"}
        style={{ margin: swiperOn ? "20px 0 20px 0" : "20px" }}
      >
        <Col>
          {loading ? (
            <Loader />
          ) : (
            <>
              <Swiper
                slidesPerView={"auto"}
                spaceBetween={20}
                freeMode={swiperOn ? true : false}
                navigation={{
                  nextEl: ".btn-next-ongoingcourse",
                  prevEl: ".btn-prev-ongoingcourse",
                }}
                onSlideChange={() => onSwiperMove()}
                resistanceRatio={0}
                modules={swiperOn ? [FreeMode, Navigation] : false}
                onReachBeginning={() => handleReachBeginning()}
                onReachEnd={() => handleReachEnd()}
                slidesOffsetAfter={swiperOn ? 20 : false}
                slidesOffsetBefore={swiperOn ? 20 : false}
              >
                {onGoingCourse.map((item, index) => (
                  <SwiperSlide style={swiperStyle} key={index} data-id={index}>
                    <SwiperChildComp item={item} index={index} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </>
          )}
        </Col>
      </Row>
    </Card>
  );
};

export default OngoingCourse;
