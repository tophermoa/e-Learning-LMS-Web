import React, { useState, useRef, useEffect } from 'react'
import { Link } from "react-router-dom";
import styled from 'styled-components';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation } from 'swiper/modules';
import { Loader } from "../../../../../../components/Loader";
import { RightOutlined, LeftOutlined } from '@ant-design/icons'
import { Col, Row, Card, Space, Button, Image } from 'antd'
import moment from 'moment'
import useActions from './hooks/useActions'
import 'moment/dist/locale/id'

// for translate
import { useTranslation } from 'react-i18next';

import defaultImage from "../../../../../../assets/images/png/general/img_thumb_default.png";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';

// styles
import styles from './styles'


const NewPrograms = ({ newProgramsLoading, listJourneyDataNewPrograms, isEmptySetter }) => {
    const { t, i18n } = useTranslation();

    const localeDate = i18n.language === 'en' ? 'en' : 'id';

    const [ swiperOn, setSwiperOn ] = useState(true)
    const [ checkState, setCheckState ] = useState()
    const { loading, newJourneys } = useActions(newProgramsLoading, listJourneyDataNewPrograms, isEmptySetter)
    const refCard = useRef(null)
    const refSwiperItem = useRef(null)

    var btnPrev = document.querySelector("#id-btn-prev-new-program")
    var btnNext = document.querySelector("#id-btn-next-newprogram")

    const swiperStyle = {
        margin: 0,
        height: '100%',
        maxWidth:"166px",
        color: '#fff',
        lineHeight: 'normal',
        textAlign: 'center'
    }

    // check swiper js must implement or not
    const checkWidthCard = (a,b, status) => {
        // if width child item + margin-right * total newJourneys < parent Card
        if((newJourneys.length * (b.offsetWidth + 20)) < a.offsetWidth){
            setSwiperOn(false)
        } else {
            if(status === "init-collapsed") btnNext.setAttribute("activestate", "true")
            setSwiperOn(true)
        }
    }

    const SwiperChildComp = ({ item, index }) => (
        <Row ref={refSwiperItem} style={styles.rowSwiperChildComp}>
            <Space direction='vertical' className='space-newprogram' size={"small"} style={styles.spaceSwiperChildComp}>
                <div style={styles.newProgramsWrapper}>
                    <div style={styles.thumbnailWrapper}>
                        <Image preview={false} width={166} height={114} style={styles.imgThumbnail} src={item.thumbnail} fallback={defaultImage} alt="New Program" />
                    </div>
                    
                        <div className='title-program' style={styles.titleProgramWrapper}>
                            <div className='break-dots-second-line' style={styles.breakDots}>
                                {item.name}
                            </div>
                        </div>
                        <div className='created-at' style={styles.availableStyle}>
                            {/* Available on {moment(item.created_date).utc().format('DD MMMM YYYY')} */}
                            {t('feature.home.main_content.available')} {moment(item.enrollment_date).locale(localeDate).format('DD MMM YYYY')}
                        </div>
                    </div>
                <div className='w-100'>
                    <Link to={`/my-learning-journey/journey/${item.id}`} data-index={index} name="btn-start-new-program-home">
                        <Button className='btn-primary' block style={styles.buttonStart}>
                            {t('feature.home.main_content.start')}
                        </Button>
                    </Link>
                </div>
            </Space>
        </Row>
    )

    const onSwiperMove = () => {
        if ( btnPrev.getAttribute('activestate') === "false" ) btnPrev.setAttribute("activestate", "true");
        if ( btnNext.getAttribute('activestate') === "false" ) btnNext.setAttribute("activestate", "true");
        btnPrev.classList.remove('btn-swiper-disabled')
    }

    const handleReachBeginning = () => {
        var intrBtnPrev = setInterval(() => {
            if ( btnPrev.classList.contains('swiper-button-disabled')){
                btnPrev.setAttribute("activestate", "false");  
                btnNext.setAttribute("activestate", "true");
                btnNext.classList.remove('btn-swiper-disabled')
                clearInterval(intrBtnPrev)
            }
        }, 100);
        
    }

    const handleReachEnd = () => {
        var intrBtnNext = setInterval(() => {
            if ( btnNext.classList.contains('swiper-button-disabled')){
                btnNext.setAttribute("activestate", "false");
                btnPrev.setAttribute("activestate", "true");
                btnPrev.classList.remove('btn-swiper-disabled')
                clearInterval(intrBtnNext)
            }
        })
    }

    const getMutation = () => {
        // define the target node
        var targetNode = document.querySelector("#arrow-collapsed");
        
        const config = { attributes: true,attributeOldValue:true  };
        
        // callback function
        const callback = function (mutationsList, observer) { 
            if(targetNode.classList.contains('show-menu') === true && targetNode.classList.contains('ant-tooltip-open') === false){
                setCheckState(true)
            }
            
            if(targetNode.classList.contains('hide-menu') === true && targetNode.classList.contains('ant-tooltip-open') === false){
                setCheckState(false)
            }
        };

        // Create observer instance
        const observer = new MutationObserver(callback);
        observer.observe(targetNode, config);
    }

    useEffect(() => {
        if(refCard.current !== null && refSwiperItem.current !== null) checkWidthCard(refCard.current, refSwiperItem.current, "init-first")
    },[refCard.current, refSwiperItem.current])

    useEffect(() => {
        setTimeout(() => {
            if(checkState !== null && checkState !== undefined && refCard.current !== null && refSwiperItem.current !== null) checkWidthCard(refCard.current, refSwiperItem.current, "init-collapsed")
        }, 250);
    },[checkState])

    useEffect(() => {
        if (!loading) {
            getMutation()
        }
    },[])

    return(
        <Card style={styles.cardStyle} bordered={false} bodyStyle={styles.cardBodyStyle} ref={refCard}>
            <Row align={"middle"} style={styles.rowWrapperHead}>
                <Col span={18} style={styles.colWrapperTitleHead}>
                    <div style={styles.textTitleHead}>
                        {t('feature.home.main_content.new_program')}
                    </div>
                </Col>
                <Col span={6} style={{visibility: swiperOn ? 'visible' : 'hidden'}}>
                    <Row style={styles.wrapperButtonArrow}>
                        <Space size={'middle'}>
                            <Col span={2}>
                                <div 
                                    style={styles.prevButtonCourse}
                                    id="id-btn-prev-new-program"
                                    className="swiper-button btn-prev-new-program btn-swiper-disabled"
                                    name="btn-swiper-prev-new-program-home"
                                >
                                    <LeftOutlined />
                                </div>
                            </Col>
                            <Col span={2}>
                                <div 
                                    style={styles.nextButtonCourse}
                                    id="id-btn-next-newprogram"
                                    className="swiper-button btn-next-newprogram"
                                    name="btn-swiper-next-new-program-home"
                                >
                                    <RightOutlined />
                                </div>
                            </Col>
                        </Space>
                    </Row>
                </Col>
            </Row>
            <Row justify={"start"} style={{margin:swiperOn ? "20px 0 20px 0" : "20px"}}>
                <Col>
                {
                    loading ? <Loader /> :
                        <>
                            <Swiper
                                slidesPerView={"auto"}
                                spaceBetween={20}
                                freeMode={swiperOn ? true : false}
                                navigation={{
                                    nextEl: ".btn-next-newprogram",
                                    prevEl: ".btn-prev-new-program"
                                }}
                                onSlideChange={() => onSwiperMove()}
                                resistanceRatio={0}
                                modules={swiperOn ? [FreeMode,  Navigation] : false}
                                onReachBeginning={() => handleReachBeginning()}
                                onReachEnd={() => handleReachEnd()}
                                slidesOffsetAfter={swiperOn ? 20 : false}
                                slidesOffsetBefore={swiperOn ? 20 : false}
                            >
                                {newJourneys.map((item, index) => (
                                    <SwiperSlide style={swiperStyle} key={index} data-id={index}>
                                        <SwiperChildComp item={item} index={index} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </>
                }
                </Col>
            </Row>
        </Card>
    )
}

export default NewPrograms