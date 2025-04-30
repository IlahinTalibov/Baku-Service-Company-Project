import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";  
import styles from "./Services.module.scss";
import heroImg from "../../../assets/images/pages/blog/bg.png";
import HomeServices from "../../../pages/home/homeService/HomeService";

export default function ItemRepairComponent() {
  const { id } = useParams<{ id: string }>(); 
  const [serviceDetailsData, setserviceDetailsData] = useState<any>(null);

   useEffect(() => {
     const fetchData = async () => {
       try {
         const res = await HomeServices.serviceDetails({ service_id: id });
 
         setserviceDetailsData(res.data);
       } catch (error) {
         console.log(error, " data error");
       }
     };
     fetchData();
   }, []);
  

  return (
    <section className="container" id="item-repair-section">
      { serviceDetailsData?.image && <img className={styles.hero_img} src={serviceDetailsData?.image} alt="Hero Image" />}

      <div className={styles.service_solutions_content}>
        <h2>{serviceDetailsData?.name}</h2>
        <div>
          <span>{serviceDetailsData?.description}</span>
        </div>

       <Link to="/applyService"> <button>Müraciət et</button></Link>
      </div>
    </section>
  );
}
