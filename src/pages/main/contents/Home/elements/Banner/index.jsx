import React, { useEffect, useRef } from "react";
import { Col, Carousel, Image } from "antd";
import styled from "styled-components";
import { RightOutlined, LeftOutlined } from "@ant-design/icons";
import { countBannerHome } from "../../../../../../config/constant/assets/index";

import Banner1 from "../../../../../../assets/images/png/home/img_banner1_home.png";
import Banner2 from "../../../../../../assets/images/png/home/img_banner2_home.png";
import Banner3 from "../../../../../../assets/images/png/home/img_banner3_home.png";
// import useBreakpoint from "antd/lib/grid/hooks/useBreakpoint";

// styles
import styles from "./styles";

const Banner = ({ isOneCol, journeyLength, isMobileVersion }) => {
  const carouselRef = useRef();

  const ToPrev = () => {
    carouselRef.current.prev();
  };

  const ToNext = () => {
    carouselRef.current.next();
  };

  const defaultBanner = [
    {
      key: 1,
      source: Banner1,
    },
  ];

  const multipleBanner = [
    {
      key: 1,
      source: Banner1,
    },
    {
      key: 2,
      source: Banner2,
    },
    {
      key: 3,
      source: Banner3,
    },
  ];

  // condition if isOneCol
  // const BannerData = isOneCol.visible === "none" ? defaultBanner : multipleBanner

  // condition if Program == 1. Because when new User, User Guide must be only 1 Program
  const BannerData = journeyLength == 1 ? defaultBanner : multipleBanner;

  // const screens = useBreakpoint();
  // const isMobileVersion = screens.xs;

  return (
    <>
      <Col
        style={styles.colWrapper}
        className={isMobileVersion ? "banner-slick-mobile" : "banner-slick"}
      >
        {isOneCol !== null ? (
          BannerData.length > 1 ? (
            <>
              <div
                style={isMobileVersion ? styles.invisible : styles.prevButton}
                onClick={() => ToPrev()}
                name="btn-swiper-prev-banner-home"
              >
                <LeftOutlined />
              </div>
              <Carousel
                auto
                autoplay={true}
                autoplaySpeed={10000}
                dotPosition="bottom"
                ref={carouselRef}
                infinite={true}
                style={styles.carouselStyle}
              >
                {BannerData.map((item, index) => (
                  <div key={item.key}>
                    <div
                      style={
                        isMobileVersion
                          ? styles.imgBannerWrapperMobile
                          : styles.imgBannerWrapper
                      }
                    >
                      <h3 style={styles.h3BannerMulti}>{item.key}</h3>
                      <img
                        alt={`Banner_${item.key}`}
                        style={styles.imgMulti}
                        src={item.source}
                      />
                    </div>
                  </div>
                ))}
              </Carousel>
              <div
                style={isMobileVersion ? styles.invisible : styles.nextButton}
                onClick={() => ToNext()}
                name="btn-swiper-next-banner-home"
              >
                <RightOutlined />
              </div>
            </>
          ) : (
            <div>
              <div
                style={
                  isMobileVersion
                    ? styles.imgBannerWrapperMobile
                    : styles.imgBannerWrapper
                }
              >
                <h3 style={styles.h3BannerSingle}>1</h3>
                <img
                  alt={`Banner_default`}
                  style={
                    isMobileVersion ? styles.imgSingleMobile : styles.imgSingle
                  }
                  src={Banner1}
                />
              </div>
            </div>
          )
        ) : null}
      </Col>
    </>
  );
};

export default Banner;
