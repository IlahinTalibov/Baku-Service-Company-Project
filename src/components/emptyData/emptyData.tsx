import React from "react";
import style from "./emptyData.module.scss";
import errorimage from "../../assets/images/error/ix_box-open (1).png";
import Button from "../shared/Button/MainButton";
import { useNavigate } from "react-router-dom";
import { on } from "events";

interface ErrorType {
  title: string;
  buttonText?: string;
  onButtonClick?: () => void;
}
const EmptyData: React.FC<ErrorType> = ({
  title,
  buttonText,
  onButtonClick,
}) => {
  const navigate = useNavigate();
  return (
    <div className={style.errorAllContainer}>
      <div className="container">
        <div className={style.errorContainer}>
          <h1 className={style.title}>{title}</h1>
          <img src={errorimage} alt="" />
          <Button
            className={style.emptyButton}
            text={buttonText ? buttonText : "Ana səhifəyə qayıt"}
            onClick={onButtonClick ? onButtonClick : () => navigate("/")}
          />
        </div>
      </div>
    </div>
  );
};

export default EmptyData;
