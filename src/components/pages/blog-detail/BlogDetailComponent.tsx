import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";  
import styles from "./blogDetail.module.scss";
import heroImg from "../../../assets/images/pages/blog/bg.png";
import BlogServices from "../../../pages/blogDetail/blogService/BlogService";


export default function BlogDetailComponent() {
  const { id } = useParams<{ id?: string }>(); 
  const [blogByIdDetail, setBlogByIdDetail] = useState<any>(null);

  useEffect(() => {
    if (!id) return; 

    const fetchData = async () => {
      try {
        const res = await BlogServices.blogById({ blog_id: id });

        if (res && res.data) {
          setBlogByIdDetail(res.data);
        }
      } catch (error) {
        console.log(error, " data error");
      }
    };
    fetchData();
  }, [id]);

  return (
    <section className="container" id="item-repair-section">
      {blogByIdDetail?.image && (
        <img className={styles.hero_img} src={blogByIdDetail?.image} alt="Hero Image" />
      )}

      <div className={styles.service_solutions_content}>
        <h2>{blogByIdDetail?.name || "Başlıq yoxdur"}</h2>
        <div>
          <span>{blogByIdDetail?.description || "Açıqlama yoxdur"}</span>
        </div>
      </div>
    </section>
  );
}