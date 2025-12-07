import { Drawer, Modal } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

// for translate
import { useTranslation } from "react-i18next";

import {
  ColorQuartenari,
  colorTextTitleMobile,
} from "../../../../../../config/constant/color/index";
import { Loader } from "../../../../../../components/Loader";

import CardOngoingProgramMobile from "../../elements/CardOngoingProgramsMobile";

function ModalListOngoingProgram({
  open,
  onClose,
  data,
  countProgress,
  isLoading,
}) {
  const { t } = useTranslation();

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
        top: "50%",
        left: "50%",
        margin: "0",
        transform: "translate(-50%, -50%)",
        position: "absolute",
        height: "100%",
      }}
      styles={{
        content: {
          borderRadius: 0,
          minHeight: "100vh",
          background: ColorQuartenari,
        },
      }}
      width={"100%"}
      keyboard
      centered
      destroyOnClose={true}
      footer={null}
      closeIcon={null}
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
          {t("feature.feature_tm.ongoing_team_program")} ({data.length || 0})
        </h2>
      </div>

      <div
        style={{ padding: 18, display: "flex", flexFlow: "column", gap: 18 }}
      >
        {!isLoading ? (
          data.map((item, i) => {
            return (
              <CardOngoingProgramMobile
                countProgress={countProgress}
                index={i}
                item={item}
              />
            );
          })
        ) : (
          <Loader />
        )}
      </div>
    </Modal>
  );
}

export default ModalListOngoingProgram;
