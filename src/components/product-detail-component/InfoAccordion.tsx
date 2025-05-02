import style from "../product-detail/productDetail.module.scss";
import PlusIcon from "../../assets/images/product-detail/Plus.svg";
import MinusIcon from "../../assets/images/product-detail/Minus.svg";
import { Collapse, CollapseProps } from "antd";

interface InfoAccordionProps {
  data: { key: string; info: string }[];
}

const InfoAccordion: React.FC<InfoAccordionProps> = ({ data }) => {
  const onChange = (key: string | string[]) => {
    console.log(key);
  };
    // {
    //   key: "2",
    //   label: (
    //     <div className={style.collapse_header_text_container}>
    //       <p>Çatdırılma şərtləri</p>
    //       <span>Xüsusiyyətləri görmək üçün kilikləyin</span>
    //     </div>
    //   ),

    //   children: (
    //     <div className={style.open_collapse}>
    //       {[...Array(3)].map((_, index) => (
    //         <div className={style.collapse_content} key={index}>
    //           <p>Zəmanət</p>
    //           <span>2 il</span>
    //         </div>
    //       ))}
    //     </div>
    //   ),
    // },
  ];
  // const items: CollapseProps["items"] = [
  //   {
  //     key: "1",
  //     label: (
  //       <div className={style.collapse_header_text_container}>
  //         <p>Xüsusiyyətlər</p>
  //         <span>Xüsusiyyətləri görmək üçün kilikləyin</span>
  //       </div>
  //     ),

  //     children: (
  //       <div className={style.open_collapse}>
  //         {data.map((item, index) => (
  //           <div className={style.collapse_content} key={index}>
  //             <p>{item.key}</p>
  //             <span>{item.info}</span>
  //           </div>
  //         ))}
  //       </div>
  //     ),
  //   },
  // ];
  const items: CollapseProps["items"] = Object.entries(data).map(
    ([key, values], index) => ({
      key: index.toString(),
      label: (
        <div className={style.collapse_header_text_container}>
          <p>{key}</p>
          <span>Məlumatı görmək üçün klikləyin</span>
        </div>
      ),
      children: (
        <div className={style.open_collapse}>
          {Array.isArray(values) &&
            values.map(
              (
                info,
                idx // Ensure values is an array before using map
              ) => (
                <div className={style.collapse_content} key={idx}>
                  <span>{info}</span>
                </div>
              )
            )}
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
