// for translate
import { useTranslation } from "react-i18next";

import HorizontalCard from "../../HorizontalCard";
import SectionTitleMobile from "../../../../../../../../elements/SectionTitleMobile";
import ModalListItemCert from "../../ModalListItemCert";
import { useState } from "react";

function CompletedProgramSection({
  journey,
  isScallingVersion,
  setModalProgramItem,
  getPointProgramPopup,
}) {
  const { t } = useTranslation();

  const [openModal, setOpenModal] = useState(false);
  const dataLimit = 2;

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <SectionTitleMobile
          data={journey}
          title={t("feature.feature_tm.completed_program")}
          onClick={() => setOpenModal(true)}
          buttonText={t("feature.feature_tm.more")}
          description={
            journey.length > 0
              ? t("feature.feature_tm.show_all_completed_programs")
              : t("feature.feature_tm.not_completed_any_program")
          }
        />

        <div>
          {journey.map((data, i) => {
            if (i >= dataLimit) return;

            return (
              <HorizontalCard
                completedOn={data.completed_date}
                key={`journey-${i}`}
                thumbnail={
                  data.thumbnail
                }
                title={data.name}
                isScallingVersion={isScallingVersion}
                onClick={() => {
                  setModalProgramItem(data);
                  getPointProgramPopup(parseInt(data.id));
                }}
              />
            );
          })}
        </div>
      </div>

      <ModalListItemCert
        data={journey}
        onClickItem={(item) => {
          setModalProgramItem(item);
          getPointProgramPopup(parseInt(item.id));
        }}
        onClose={() => setOpenModal(false)}
        open={openModal}
        type={"completed"}
        isScallingVersion={isScallingVersion}
        title={`${t("feature.feature_tm.completed_program")} (${
          journey?.length || 0
        })`}
        emptyMessage={t("feature.feature_tm.not_completed_any_program")}
      />
    </>
  );
}

export default CompletedProgramSection;
