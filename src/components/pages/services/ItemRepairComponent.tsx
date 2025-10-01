import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./Services.module.scss";
import HomeServices from "../../../pages/home/homeService/HomeService";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { RootState } from "../../../redux/store";
import { useSelector } from "react-redux";

export default function ItemRepairComponent() {
  const { id } = useParams<{ id: string }>();
  const [serviceDetailsData, setserviceDetailsData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const translations = useSelector(
    (state: RootState) => state.translations?.data
  );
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
  }, [id, selectedLanguage]);

  const handleNavigateToServiceScreen = () => {
    if (serviceDetailsData.service_group_id === 25) {
      navigate(`/repair`);
    } else if (serviceDetailsData.service_group_id === 26) {
      navigate(`/install`);
    } else {
      navigate(`/applyService`);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <LoadingComponent
          baseColor="#e5e7eb"
          highlightColor="#f3f4f6"
          height={30}
          width={200}
        />
        <LoadingComponent count={2} />
      </div>
    );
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

        <button onClick={handleNavigateToServiceScreen}>
          {translations?.apply}
        </button>
      </div>
    </section>
  );
}
