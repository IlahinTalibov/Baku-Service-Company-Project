import React, { CSSProperties } from "react";
import ReactLoading from "react-loading";

interface LoadingType {
  bgColor?: string;
}

const LoadingComponent: React.FC<LoadingType> = ({ bgColor }) => {
  const containerStyle: CSSProperties = {
    position: "fixed",
    top: "0",
    left: "0",
    right: "0",
    bottom: "0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: bgColor ? bgColor : "rgba(0, 0, 0, 0.24)",
    zIndex: 9999,
  };

  return (
    <div style={containerStyle}>
      <ReactLoading
        type={"spin"}
        color={"#3983f0"}
        height={"7%"}
        width={"7%"}
      />
    </div>
  );
};

export default LoadingComponent;
