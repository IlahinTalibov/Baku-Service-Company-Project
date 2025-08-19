import style from "../product-detail/productDetail.module.scss";
import PlusIcon from "../../assets/images/product-detail/Plus.svg";
import MinusIcon from "../../assets/images/product-detail/Minus.svg";
import { Collapse, CollapseProps } from "antd";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

interface InfoAccordionProps {
  data: { key: string; info: string }[];
}

const InfoAccordion: React.FC<InfoAccordionProps> = ({ data }) => {
  const onChange = (key: string | string[]) => {
    console.log(key);
  };
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );

  const items: CollapseProps["items"] = Object.entries(data).map(
    ([key, values], index) => ({
      key: index.toString(),
      label: (
        <div className={style.collapse_header_text_container}>
          <p>{key}</p>
          <span>{translations?.click_for_info}</span>
        </div>
      ),
      children: (
        <div className={style.open_collapse}>
          {Array.isArray(values) &&
            values.map((info, idx) => (
              <div className={style.collapse_content} key={idx}>
                <span>{info}</span>
              </div>
            ))}
        </div>
      ),
    })
  );

  const customExpandIcon = (panelProps: any) => {
    return panelProps.isActive ? (
      <img src={MinusIcon} alt="Collapse Icon" />
    ) : (
      <img src={PlusIcon} alt="Expand Icon" />
    );
  };
  return (
    <div className={style.extraInfo}>
      <Collapse
        defaultActiveKey={["1"]}
        onChange={onChange}
        expandIconPosition={"end"}
        items={items}
        expandIcon={customExpandIcon}
      />
    </div>
  );
};

export default InfoAccordion;
