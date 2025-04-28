import React from "react";
import serviceImg from "../../../assets/images/pages/about/bg.png";
import serviceImg2 from "../../../assets/images/pages/about/bg (1).png";
import serviceImg3 from "../../../assets/images/pages/about/bg (3).png";
import serviceImg4 from "../../../assets/images/pages/home/hero-section/imageSwiper.jpeg";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";

const images = [
  serviceImg4,
  serviceImg2,
  serviceImg3,
  serviceImg,
  serviceImg2,
  serviceImg3,
];

const renderItem = (item: any) => {
  return (
    <img
      style={{ height: 280, objectFit: "cover", borderRadius: 20 }}
      src={item}
    />
  );
};

export default function ProfessionalService() {
  return (
    <SwipperComponent
      title="Peşəkar xidmət"
      data={images}
      renderItem={renderItem}
    />
  );
}
