import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "antd";
import { LoadingOutlined, RightOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";

// color config
import {
  borderShowTeam,
  ColorPrimary,
  colorTextDesc,
  colorTextTitleMobile
} from "../../../../../../config/constant/color/index";

function SectionTitleMobile({
  title,
  loading,
  data,
  buttonLink,
  linkTo,
  onClick,
  buttonText,
  description,
  noCounter,
  noButton,
}) {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const { t } = useTranslation();

  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 9,
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "start",
          display: "flex",
          flexFlow: "column",
          justifyContent: "space-between",
          width: "100%",
          gap: 2,
          paddingTop: title === t("feature.feature_tm.completed_program") && data?.length > 2 ? 2 : 0,
        }}
      >
        <h2
          style={{
            alignItems: "center",
            color: colorTextTitleMobile,
            fontSize: 16,
            fontWeight: 500,
            marginBottom: 0,
            textAlign: "left",
          }}
          text-title="text-title-ongoing-team-program-team-monitoring-mobile"
        >
          {title}{" "}
          {noCounter ? (
            ""
          ) : loading ? (
            <LoadingOutlined style={{ margin: 0 }} spin />
          ) : (
            `(${data.length || 0})`
          )}
        </h2>
        {description && (
          <p style={{ fontSize: 10, color: colorTextDesc }}>{description}</p>
        )}
      </div>

      {noButton ? (
        ""
      ) : buttonLink ? (
        <Link
          to={linkTo}
          name="btn-link-show-ongoing-team-program-team-monitoring"
          style={{ lineHeight: "normal" }}
        >
          <Button
            style={{
              alignItems: "center",
              backgroundColor: "transparent",
              border: "none",
              borderRadius: "6px",
              boxShadow: "none",
              color: borderShowTeam,
              display: "flex",
              fontSize: "14px",
              fontWeight: "500",
              marginLeft: "auto",
              marginRight: "0",
              outlined: "none",
              padding: "0px",
              lineHeight: "normal",
              height: "auto",
            }}
          >
            {buttonText}{" "}
            <RightOutlined style={{ color: ColorPrimary, fontSize: 12 }} />
          </Button>
        </Link>
      ) : (
        data.length > 2 && (
          <Button
            style={{
              alignItems: "center",
              backgroundColor: "transparent",
              border: "none",
              borderRadius: "6px",
              boxShadow: "none",
              color: borderShowTeam,
              display: "flex",
              fontSize: "14px",
              fontWeight: "500",
              marginLeft: "auto",
              marginRight: "0",
              outlined: "none",
              padding: "9px 0px",
              lineHeight: "normal",
              height: "auto",
            }}
            disabled={isRedirecting}
            onClick={() => {
              if (!onClick) return;
              setIsRedirecting(true);
              setTimeout(() => {
                onClick();
                setIsRedirecting(false);
              }, 3000);
            }}
          >
            {isRedirecting ? (
              <>
                {buttonText}{" "}
                <LoadingOutlined style={{ color: ColorPrimary, fontSize: 12 }} spin />
              </>
            ) : (
              <>
                {buttonText}{" "}
                <RightOutlined style={{ color: ColorPrimary, fontSize: 12 }} />
              </>
            )}
          </Button>
        )
      )}
    </div>
  );
}

export default SectionTitleMobile;
