import React from "react";
import { Row, Image, Divider, Flex, Skeleton } from "antd";

import Learningpoints from "../assets/images/svgs/ic_learningpoints_programdesc.svg";
import Category from "../assets/images/svgs/ic_type_moduledesc.svg";

// for translate
import { useTranslation } from "react-i18next";

// color config
import { textTitleProfile } from "../config/constant/color/index";

const ModalModuleDesc = ({
  loading,
  wraperStyle,
  rowImageStyle,
  thumbnail,
  divRightStyle,
  pModuleStyle,
  titleModuleDescStyle,
  moduleName,
  rowBottomFirstStyle,
  rowBottomSecondStyle,
  pointImageWidth,
  totalPoint,
  moduleType,
  dividerStyle,
  desc,
  overDue,
  isMobileVersion,
}) => {
  const { t, i18n } = useTranslation();

  return (
    <>
      <div style={wraperStyle}>
        <Flex vertical={isMobileVersion}>
          <Row
            className={`row-image ${isMobileVersion ? "" : "me-4"}`}
            style={rowImageStyle}
          >
            {loading ? (
              <Skeleton.Avatar
                active
                shape="square"
                style={{ width: "165px", height: "113px", borderRadius: "8px" }}
              />
            ) : (
              thumbnail
            )}
          </Row>

          <div className="div-right" style={divRightStyle}>
            {loading ? (
              <Skeleton.Input
                active
                size={16}
                style={{ marginBottom: "10px", minWidth: "70px" }}
              />
            ) : (
              <p className="p-module" style={pModuleStyle}>
                {t("feature.feature_mylj.main_content.module_cap")}
              </p>
            )}
            <Row>
              {loading ? (
                <Skeleton.Input
                  active
                  size={22}
                  style={{ marginRight: "8px", minWidth: "300px" }}
                />
              ) : (
                <span
                  className="title-module-desc"
                  style={titleModuleDescStyle}
                >
                  {moduleName}
                </span>
              )}

              {overDue !== undefined ? overDue : null}
            </Row>
            <Row>
              {loading ? (
                <Skeleton.Input
                  active
                  size={20}
                  style={{ marginTop: "15px", minWidth: "250px" }}
                />
              ) : (
                <>
                  <Row className="row-bottom" style={rowBottomFirstStyle}>
                    <Image
                      width={pointImageWidth}
                      src={Category}
                      preview={false}
                    />
                    <span
                      style={{
                        color: textTitleProfile,
                        fontWeight: "500",
                        margin: "0 5px",
                        lineHeight: "normal",
                      }}
                    >
                      {moduleType !== null && moduleType !== "" ? (
                        moduleType
                      ) : (
                        <>-</>
                      )}
                    </span>
                  </Row>
                  <Row className="row-bottom" style={rowBottomSecondStyle}>
                    <Image
                      width={pointImageWidth}
                      src={Learningpoints}
                      preview={false}
                    />
                    {totalPoint !== undefined ? totalPoint : null}
                  </Row>
                </>
              )}
            </Row>
          </div>
        </Flex>

        {!isMobileVersion && <Divider style={dividerStyle} />}

        {loading ? <Skeleton paragraph={{ rows: 10 }} active /> : desc}
      </div>
    </>
  );
};

export default ModalModuleDesc;
