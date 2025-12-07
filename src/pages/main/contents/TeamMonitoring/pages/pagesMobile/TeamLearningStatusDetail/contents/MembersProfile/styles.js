const styles = {
  contentWrapper: (isMobileVersion) => ({
    padding: isMobileVersion ? 0 : "20px 40px",
  }),
  rowHomeTitle: {
    marginBottom: "20px",
    lineHeight: "normal",
  },
  exportWrapper: {
    width: "1217px",
    maxWidth: "1217px",
    lineHeight: "normal",
    textAlign: "left",
    overflow: "hidden",
    height: 0,
  },
};

export default styles;
