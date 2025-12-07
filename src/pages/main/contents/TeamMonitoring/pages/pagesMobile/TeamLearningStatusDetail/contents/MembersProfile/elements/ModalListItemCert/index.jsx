import { Modal } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

import {
  ColorQuartenari,
  colorTextTitleMobile,
} from "../../../../../../../../../../../config/constant/color/index";
import { Loader } from "../../../../../../../../../../../components/Loader";

import HorizontalCard from "../HorizontalCard";

function ModalListItemCert({
  title,
  open,
  onClose,
  type,
  data,
  isLoading,
  onClickItem,
  isScallingVersion,
  emptyMessage,
}) {
  const renderItem = (item, i) => {
    switch (type) {
      case "certificate":
        return (
          <HorizontalCard
            earned={item.recived}
            isScallingVersion={isScallingVersion}
            key={`certificates-list-${item.id}`}
            noMargin
            onClick={() => onClickItem(item)}
            program={item.journey_name}
            thumbnail={item.file_name}
            title={item.name_certif}
          />
        );
      case "badge":
        return (
          <HorizontalCard
            earned={item.created_at}
            isScallingVersion={isScallingVersion}
            key={`achievements-list-${i}`}
            moduleBadge={item.module}
            noMargin
            onClick={() => onClickItem(item)}
            thumbnail={item.logo}
            thumbnailBadge
            title={item.name}
          />
        );
      case "completed":
        return (
          <HorizontalCard
            completedOn={item?.completed_date}
            isScallingVersion={isScallingVersion}
            key={`journey-list-${i}`}
            noMargin
            onClick={() => onClickItem(item)}
            thumbnail={
              item?.thumbnail
            }
            title={item?.name}
          />
        );
      case "additional":
        return (
          <HorizontalCard
            earned={item.completed_date}
            isScallingVersion={isScallingVersion}
            key={`additional-list-${i}`}
            noMargin
            onClick={() => onClickItem(item)}
            program={item.journey_name}
            thumbnail={item.thumbnail}
            title={item.module_name}
          />
        );
      default:
        return "";
    }
  };

  return (
    <Modal
      open={open}
      mask={false}
      maskClosable={false}
      transitionName=""
      style={{
        maxWidth: "585px",
        borderRadius: "0px",
        textAlign: "center",
        margin: "0",
      }}
      styles={{
        content: {
          borderRadius: 0,
          // boxShadow: "none",
          // height: "100vh",
          background: ColorQuartenari,
          // overflowY: "auto",
        },
      }}
      width={"100%"}
      keyboard
      centered
      destroyOnClose={true}
      footer={null}
      closeIcon={null}
      wrapClassName="modal-list-item"
    >
      <div
        style={{
          background: "white",
          padding: 24,
          display: "flex",
          gap: 13,
          color: colorTextTitleMobile,
        }}
      >
        <ArrowLeftOutlined
          style={{
            width: "15px",
            height: "15px",
          }}
          onClick={onClose}
        />

        <h2
          style={{
            fontSize: 16,
            fontWeight: 500,
            margin: 0,
          }}
        >
          {title}
        </h2>
      </div>

      <div
        style={{ padding: 18, display: "flex", flexFlow: "column", gap: 18, height: "calc(100vh - 65px)", overflowY: "auto" }}
      >
        {!isLoading ? (
          data?.length === 0 ? (
            <p style={{ color: colorTextTitleMobile }}>{emptyMessage}</p>
          ) : (
            data.map((item, i) => {
              return renderItem(item, i);
            })
          )
        ) : (
          <Loader />
        )}
      </div>
    </Modal>
  );
}

export default ModalListItemCert;
