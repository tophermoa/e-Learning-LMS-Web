import { useState, useEffect } from "react";
import { Modal, List, Typography } from "antd";
import { DownOutlined, CloseOutlined, CheckOutlined } from "@ant-design/icons";

const { Text } = Typography;

// For translation
import { useTranslation } from "react-i18next";

import {
  ColorPrimary,
  colorTextTitleMobile,
} from "../../../../../../config/constant/color/index";

const DropdownMobile = ({
  isMobileVersion,
  isScallingVersion,
  onSelect,
  options,
  selectedItem,
}) => {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState();

  useEffect(() => {
    if (open) {
      setSelected(selectedItem);
    }
  }, [open]);

  const handleSelect = (item) => {
    setSelected(item);
    onSelect(item);
    setOpen(false);
  };

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        style={{
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: 150,
          background: "white",
          padding: "12px 16px",
          borderRadius: 8,
          justifyContent: "space-between",
          border: `1px solid #E5E5E6`,
        }}
      >
        <span
          className="break-dots-first-line"
          style={{
            textAlign: "left",
            fontSize: 14,
            fontWeight: 400,
            color: "#292929",
            marginRight: 8,
            lineHeight: "16px",
            overflow: "hidden",
            wordBreak: "break-all",
          }}
        >
          {options.find((v) => v.value === selectedItem)?.label ||
            t("feature.feature_tm.select_progression_header_mobile")}
        </span>
        <DownOutlined
          style={{
            color: "#292929",
            fontSize: 14,
          }}
        />
      </div>

      <Modal
        open={open}
        footer={null}
        closeIcon={
          <CloseOutlined
            style={{
              color: colorTextTitleMobile,
              width: "13px",
              height: "13px",
            }}
          />
        }
        onCancel={() => setOpen(false)}
        centered
        styles={{
          body: {
            maxHeight: "90vh",
            borderRadius: "16px",
          },
        }}
        className="modal-select-program"
        maskClosable={false}
        transitionName="ant-fade"
        width={
          isMobileVersion
            ? isScallingVersion
              ? `${585 * 0.9}px`
              : "90%"
            : "90%"
        }
        keyboard
        closable={true}
        style={{ borderRadius: "16px" }}
      >
        <h3
          style={{
            textAlign: "left",
            fontSize: 18,
            fontWeight: 500,
            color: colorTextTitleMobile,
            marginBottom: 0,
            padding: "24px 24px 0 24px",
          }}
        >
          {t("feature.feature_tm.select_progression_header_mobile")}
        </h3>
        <List
          dataSource={options}
          className="option-company"
          style={{
            maxHeight: "60vh",
            overflowY: "auto",
            marginTop: "16px",
            padding: "0px 24px 24px 24px",
          }}
          renderItem={(item) => (
            <List.Item
              onClick={() => handleSelect(item.value)}
              style={{
                cursor: "pointer",
                background: "transparent",
                flexWrap: "nowrap",
              }}
            >
              <Text
                type={item.value === selected ? "success" : undefined}
                style={{ maxWidth: "100%" }}
              >
                {item.label}
              </Text>
              {item.value === selected && (
                <CheckOutlined
                  style={{
                    color: ColorPrimary,
                    width: "15px",
                    height: "11px",
                  }}
                />
              )}
            </List.Item>
          )}
        />
      </Modal>
    </>
  );
};

export default DropdownMobile;
