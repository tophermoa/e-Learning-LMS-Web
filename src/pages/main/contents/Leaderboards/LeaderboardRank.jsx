import { Card, Avatar, Typography } from "antd";
import {
  ColorPrimary,
  colorTextDesc,
  whiteColor,
  colorTextTitleMobile,
  colorPrimarySoft,
} from "../../../../config/constant/color/index";
import { useTranslation } from "react-i18next";

const { Text } = Typography;

const LeaderboardRank = ({ data, yourRank }) => {
  const { t, i18n } = useTranslation();

  // const youInBottom = data.find((d) => d.isyou === 1 && d.rank > 14);

  // const finalData =
  //   data.filter((item) => item.isyou === 1).length > 0
  //     ? data.slice(0, 11)
  //     : data.slice(0, 12);
  // console.log("youInBottom", youInBottom);

  const numberWithDot = (x) => {
    if (x !== null && x !== undefined) {
      return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
  };

  const renderItem = (item) => {
    const isYou = item.isyou === 1;

    return (
      <Card
        key={item.rank}
        style={{
          background: isYou ? colorPrimarySoft : whiteColor,
          border: isYou ? "1px solid #F16F24" : "none",
          marginBottom: 12,
          borderRadius: 10,
          boxShadow: "0px 1px 4px #0000001A",
        }}
        className="card-leaderboard-rank"
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Text
            style={{
              width: 35,
              fontSize: 14,
              color: colorTextTitleMobile,
              fontWeight: 400,
              textAlign: "left",
            }}
          >
            #
            {item.isyou !== undefined && item.isyou === 1
              ? yourRank
              : parseInt(item.rank)}
          </Text>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              margin: "0 auto 0 8px",
              width: "100%",
            }}
          >
            <Avatar
              size={48}
              src={item.picture}
              style={{
                backgroundColor: ColorPrimary,
                border: "none",
              }}
            >
              {item.firstname && Array.from(item.firstname)[0].toUpperCase()}
            </Avatar>
            <div style={{ textAlign: "left", display: "block", width: "73%" }}>
              <div
                className="break-dots-first-line"
                style={{
                  fontWeight: 500,
                  fontSize: 12,
                  lineHeight: "15px",
                  color: colorTextTitleMobile,
                  marginBottom: 3,
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  paddingRight: "8px",
                  wordBreak: "break-all",
                }}
              >
                {isYou
                  ? t("feature.feature_leaderboards.table.you")
                  : item.firstname + " " + item.lastname}
              </div>
              <div
                className="break-dots-first-line"
                style={{
                  fontSize: 10,
                  fontWeight: 400,
                  lineHeight: "12px",
                  color: colorTextDesc,
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  paddingRight: "8px",
                  wordBreak: "break-all",
                }}
              >
                {item.role}
                {/* Social Media & Community Manager Social Media & Community
                Manager Social Media & Community Manager Social Media &
                Community Manager Social Media & Community Manager Social Media
                & Community Manager */}
              </div>
            </div>
          </div>
          <Text
            style={{
              fontSize: 12,
              color: colorTextTitleMobile,
              fontWeight: 500,
              lineHeight: "15px",
              whiteSpace: "nowrap",
              width: "42px",
              textAlign: "right",
            }}
          >
            {numberWithDot(parseInt(item.totalgrade))}
            {/* 99999 */}
          </Text>
        </div>
      </Card>
    );
  };

  // const renderItemInBottom = (item) => {
  //   const isYou = item.isyou === 1;

  //   return (
  //     <Card
  //       key={item.rank}
  //       style={{
  //         background: isYou ? colorPrimarySoft : whiteColor,
  //         border: isYou ? "1px solid #F16F24" : "none",
  //         marginBottom: 12,
  //         borderRadius: 10,
  //         boxShadow: "0px 1px 4px #0000001A",
  //         position: "sticky",
  //         bottom: 15,
  //       }}
  //       className="card-leaderboard-rank"
  //     >
  //       <div
  //         style={{
  //           display: "flex",
  //           alignItems: "center",
  //           justifyContent: "space-between",
  //         }}
  //       >
  //         <Text
  //           style={{
  //             width: 25,
  //             fontSize: 14,
  //             color: colorTextTitleMobile,
  //             fontWeight: 400,
  //           }}
  //         >
  //           #{item.rank}
  //         </Text>
  //         <div
  //           style={{
  //             display: "flex",
  //             alignItems: "center",
  //             gap: 12,
  //             margin: "0 auto 0 14px",
  //           }}
  //         >
  //           {item.picture ? (
  //             <Avatar src={item.picture} size={40} />
  //           ) : (
  //             <Avatar size={40} style={{ backgroundColor: ColorPrimary }}>
  //               {item.firstname.charAt(0)}
  //             </Avatar>
  //           )}
  //           <div style={{ textAlign: "left", marginRight: 5 }}>
  //             <div
  //               style={{
  //                 fontWeight: 500,
  //                 fontSize: 12,
  //                 lineHeight: "15px",
  //                 color: colorTextTitleMobile,
  //                 marginBottom: 3,
  //               }}
  //             >
  //               {t("feature.feature_leaderboards.table.you")}
  //             </div>
  //             <div
  //               style={{
  //                 fontSize: 10,
  //                 fontWeight: 400,
  //                 lineHeight: "12px",
  //                 color: colorTextDesc,
  //               }}
  //             >
  //               {item.role}
  //             </div>
  //           </div>
  //         </div>
  //         <Text
  //           style={{
  //             fontSize: 12,
  //             color: colorTextTitleMobile,
  //             fontWeight: 500,
  //             lineHeight: "15px",
  //           }}
  //         >
  //           {numberWithDot(parseInt(item.totalgrade))}
  //         </Text>
  //       </div>
  //     </Card>
  //   );
  // };

  return (
    <div style={{ margin: "auto", padding: "20px 18px 20px 18px" }}>
      {/* {finalData.length > 0 && finalData.map(renderItem)} */}
      {data.length > 0 && data.map(renderItem)}
      {/* {youInBottom && renderItemInBottom(youInBottom)} */}
    </div>
  );
};

export default LeaderboardRank;
