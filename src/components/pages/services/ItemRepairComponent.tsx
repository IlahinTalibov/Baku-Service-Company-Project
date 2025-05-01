import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "./Services.module.scss";
import HomeServices from "../../../pages/home/homeService/HomeService";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

export default function ItemRepairComponent() {
  const { id } = useParams<{ id: string }>();
  const [serviceDetailsData, setserviceDetailsData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await HomeServices.serviceDetails({ service_id: id });
        setserviceDetailsData(res.data);
      } catch (error) {
        console.log(error, " data error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);
  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }
  return (
    <section className="container" id="item-repair-section">
      {serviceDetailsData?.image && (
        <img
          className={styles.hero_img}
          src={serviceDetailsData?.image}
          alt="Hero"
        />
      )}

      <div className={styles.service_solutions_content}>
        <h2>{serviceDetailsData?.name}</h2>
        <div>
          <span>{serviceDetailsData?.description}</span>
        </div>

        <Link to="/applyService">
          {" "}
          <button>Müraciət et</button>
        </Link>
      </div>
    </section>
  );
}
