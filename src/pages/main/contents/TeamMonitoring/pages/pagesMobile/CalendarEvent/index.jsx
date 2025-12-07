import { useState, useEffect, useRef } from "react";
import { Card, Typography, ConfigProvider } from "antd";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useOutletContext } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "../../../../../../../components/Loader";
import moment from "moment";
import "moment/locale/id";

import useActions from "./hooks/useActions";

// for translate
import { useTranslation } from "react-i18next";

import styles from "./styles";
import ModalDetailEvent from "../../../elements/ModalDetailEvent";
import LearningEventItem from "../../../elements/LearningEventItem";

import { subsDate } from "./utils";
import {
  backgroundCard,
  ColorPrimary,
} from "../../../../../../../config/constant/color/index";

const { Text } = Typography;

const CalendarEvent = ({ isMobileVersion }) => {
  const reRenderMenu = useSelector((state) => state.localization.reRenderMenu);
  const { t, i18n } = useTranslation();
  const localeDate = i18n.language === "en" ? "en" : "id";
  const [TMOutlet] = useOutletContext();
  const [modalDate, setModalDate] = useState(false);
  const [ellipsis, setEllipsis] = useState(true);
  const [currMonthRangeDate, setCurrMonthRangeDate] = useState();
  const [idEvent, setIdEvent] = useState(0);

  const isScallingVersion =
    (window?.innerWidth <= 991 && window.innerWidth >= 768) ||
    window?.innerWidth === 581;

  const {
    loadingCal,
    dataCalRaw,
    dataCal,
    loadingEventDetail,
    dataEventDetail,
    confirmUser,
    notConfirmUser,
    declineUser,
  } = useActions(currMonthRangeDate, modalDate, idEvent, isMobileVersion);

  const isPhoneSEVersion =
    window?.innerWidth === 375 && window.innerHeight === 667;

  const { setHomeTitle, location } = TMOutlet;

  const calendarRef = useRef();

  useEffect(() => {
    setHomeTitle(t("feature.feature_tm.calendar"));
  }, [reRenderMenu]);

  const handleToday = () => {
    const calendarApi = calendarRef.current.getApi();
    calendarApi.today();
  };

  const handleDateClick = (arg) => {
    // console.log(arg.event.title)
    setIdEvent(arg.event.id);
    setModalDate(!modalDate);
  };

  const handleListClick = (id) => {
    setIdEvent(id);
    setModalDate(!modalDate);
  };

  // const eventData = [
  //     {
  //         id:2235, testprop:"prop 0", title: 'Intermediate Credit Training Phase 1', start: '2024-03-07', end: '2024-03-10',color:"#F16F24",textColor:"#FFFFFF"
  //     },
  //     {
  //         id:2234, testprop:"prop 1", title: 'Basic Credit Training', start: '2024-03-09', end: '2024-03-10',color:"#F16F24",textColor:"#FFFFFF"
  //     },
  //     {
  //         id:2236, testprop:"prop 2", title: 'Performance Boost Summit', start: '2024-03-23', end: '2024-03-26',color:"#F16F24",textColor:"#FFFFFF"
  //     },
  //     {
  //         id:2237, testprop:"prop 3", title: 'Empowerment Summit for Goal Attainment: this is long text', start: '2024-03-29', end: '2024-03-30',color:"#F16F24",textColor:"#FFFFFF"
  //     }
  // ]

  const renderEventContent = (eventInfo) => {
    return (
      <>
        <Text
          style={
            ellipsis
              ? {
                  width: "100%",
                }
              : undefined
          }
          ellipsis={
            ellipsis
              ? {
                  tooltip: {
                    title: eventInfo.event.title,
                    placement: "topLeft",
                    arrow: false,
                  },
                }
              : false
          }
        >
          {eventInfo.event.title}
        </Text>
      </>
    );
  };

  const normalizeDataMobile = subsDate(dataCalRaw, i18n);

  const remappingDataShowOnlySelectedMonth = (data) => {
    if (!currMonthRangeDate) return [];
    const startMonth = new Date(currMonthRangeDate.startStr).getMonth() + 1; // +1 because getMonth() from array 0
    const startYear = new Date(currMonthRangeDate.startStr).getFullYear();
    return data.filter((item) => {
      const itemDate = new Date(item.start_date);
      return (
        itemDate.getMonth() === startMonth &&
        itemDate.getFullYear() === startYear
      );
    });
  };

  const expandEventsByDateRange = (data = []) => {
    const result = [];

    data.forEach((event, index) => {
      const start = new Date(event.start);
      const end = new Date(event.end);

      // jika sama langsung push
      if (event.start === event.end) {
        result.push(event);
      } else {
        // looping dari start ke end
        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
          const dateStr = d.toISOString().split("T")[0]; // format YYYY-MM-DD

          result.push({
            ...event,
            id: event.id + "_" + dateStr, // membuat id unik per hari
            start: dateStr,
            end: dateStr, // samakan dengan start_date (per hari)
          });
        }
      }
    });

    return result;
  };

  const remappingData = remappingDataShowOnlySelectedMonth(normalizeDataMobile);
  const expandedData = expandEventsByDateRange(dataCal);

  const renderMobileList = () => {
    if (loadingCal) return <Loader />;
    if (dataCal.length === 0) {
      return "";
    }

    return (
      <div
        style={{
          width: "100%",
          padding: "18px",
          // overflowY: "auto",
          // height: isPhoneSEVersion ? "calc(53vh - 67px)" : "calc(60vh - 67px)",
        }}
      >
        {remappingData.map((data, i) => {
          const isLast = i === remappingData.length - 1;
          return (
            <Card
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: isLast ? 0 : 18,
                textAlign: "left",
              }}
              styles={{ body: styles.bodyStyle }}
              variant="outlined"
              onClick={() => handleListClick(data.id)}
            >
              <LearningEventItem
                data={data}
                isMobileVersion={isMobileVersion}
                onClick={() => {}}
              />
            </Card>
          );
        })}
      </div>
    );
  };

  const renderOrangeDot = (info) => {
    const hasEvent = expandedData.some((event) => {
      const eventDate = new Date(event.start).toDateString();
      const cellDate = new Date(info.event.start).toDateString();
      return eventDate === cellDate;
    });

    if (hasEvent) {
      return (
        <div
          className="orange-dot"
          style={{
            width: "6px",
            height: "6px",
            backgroundColor: ColorPrimary,
            borderRadius: "50%",
            margin: "4px auto 0 auto",
            position: "absolute",
            bottom: isMobileVersion ? (isScallingVersion ? 13 : 12) : 12,
            left: isMobileVersion ? (isScallingVersion ? "47%" : "43%") : "47%",
          }}
        ></div>
      );
    }
  };

  // Get dynamic device height
  const deviceHeight = window?.innerHeight || 800;
  const calendarHeight = isPhoneSEVersion
    ? deviceHeight - 120
    : isScallingVersion
    ? deviceHeight - 100
    : deviceHeight - 80;

  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "Roboto",
          borderRadiusLG: "24px",
        },
      }}
    >
      <div
        style={{
          overflowY: "auto",
          // height: calendarHeight,
          width: "100%",
          height: "90vh"
        }}
      >
        <Card
          className={`card-calendar-teammonitoring calender-mobile ${
            isMobileVersion ? "hide-more-on-mobile" : ""
          }`}
          style={styles.cardStyle(isMobileVersion)}
          styles={{
            body: {
              padding: isMobileVersion ? "0 12px 12px 12px" : 20,
              boxShadow: isMobileVersion
                ? "none"
                : "3px 0 16px rgba(0, 0, 0, 0.1)",
              borderRadius: isMobileVersion ? 0 : "8px",
            },
          }}
          variant="outlined"
        >
          <FullCalendar
            locale={localeDate}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            customButtons={{
              today: {
                text: t("feature.feature_tm.today"),
                click: () => handleToday(),
              },
            }}
            headerToolbar={{
              left: isMobileVersion ? "prev" : "prev,next today",
              center: "title",
              right: isMobileVersion ? "next" : "",
            }}
            datesSet={(event) => {
              // call every onChange Month
              const dateCurr = {};
              dateCurr.startStr = event.startStr;
              dateCurr.endStr = event.endStr;
              setCurrMonthRangeDate(dateCurr);
            }}
            eventClick={handleDateClick}
            firstDay={1}
            initialView="dayGridMonth"
            editable={false}
            selectable={false}
            selectMirror={true}
            dayMaxEvents={true}
            events={expandedData}
            eventDidMount={(info) => {
              // spacing between events
              info.el.style.borderBottomWidth = !isMobileVersion && "2px";
              info.el.style.borderRadius = !isMobileVersion && "3px";
              info.el.style.border = isMobileVersion && "none";
            }}
            eventContent={
              isMobileVersion ? renderOrangeDot : renderEventContent
            }
            ref={calendarRef}
            dayMaxEventRows={!!isMobileVersion}
          />
        </Card>

        {isMobileVersion && renderMobileList()}
      </div>

      <ModalDetailEvent
        confirmUser={confirmUser}
        data={dataEventDetail}
        declineUser={declineUser}
        isMobileVersion={isMobileVersion}
        loading={loadingEventDetail}
        notConfirmUser={notConfirmUser}
        onClose={() => setModalDate(!modalDate)}
        open={modalDate}
      />
    </ConfigProvider>
  );
};

export default CalendarEvent;
