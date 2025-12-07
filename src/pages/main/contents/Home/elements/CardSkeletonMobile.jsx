import { Card, Skeleton } from "antd";

const CardSkeletonMobile = ({ loading }) => {
  return (
    <Card
      loading={loading}
      style={{ minWidth: 300, width: "100%", marginTop: 20 }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 4,
        }}
      >
        <Skeleton.Image active />
        <Skeleton paragraph={{ rows: 2 }} active />
      </div>
    </Card>
  );
};

export default CardSkeletonMobile;
