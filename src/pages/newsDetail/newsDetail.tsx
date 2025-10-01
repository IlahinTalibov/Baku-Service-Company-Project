import styles from "./NewsDetail.module.scss";
import ContactSection from "../../components/shared/Contact/ContactSection";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NewsServices from "../news/newsServices/newsServices";
import LoadingComponent from "../../components/LodingComponent/LoadingComponent";

const NewsDetail = () => {
  const { id } = useParams<{ id?: string }>();
  const [newsDeatil, setNewsDetail] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await NewsServices.GetNewsById(id);

        if (res && res.data) {
          setNewsDetail(res.data.data);
        }
      } catch (error) {
        console.log(error, " data error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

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
    <div>
      <section className="container" id="item-repair-section">
        {newsDeatil?.image && (
          <img className={styles.hero_img} src={newsDeatil?.image} alt="Hero" />
        )}
        <div className={styles.service_solutions_content}>
          <h2>{newsDeatil?.name || "Başlıq yoxdur"}</h2>
          <div>
            <span>{newsDeatil?.description || "Açıqlama yoxdur"}</span>
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  );
};

export default NewsDetail;
