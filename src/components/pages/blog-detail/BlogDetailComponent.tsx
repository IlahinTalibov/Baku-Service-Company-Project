import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "./blogDetail.module.scss";
import BlogServices from "../../../pages/blogDetail/blogService/BlogService";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

export default function BlogDetailComponent() {
  const { id } = useParams<{ id?: string }>();
  const [blogByIdDetail, setBlogByIdDetail] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await BlogServices.blogById({ blog_id: id });

        if (res && res.data) {
          setBlogByIdDetail(res.data);
        }
      } catch (error) {
        console.log(error, " data error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, selectedLanguage]);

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
      {blogByIdDetail?.image && (
        <img
          className={styles.hero_img}
          src={blogByIdDetail?.image}
          alt="Hero"
        />
      )}

      <div className={styles.service_solutions_content}>
        <h2>{blogByIdDetail?.title || "Başlıq yoxdur"}</h2>
        <div>
          <span>{blogByIdDetail?.description || "Açıqlama yoxdur"}</span>
        </div>
      </div>
    </section>
  );
}
