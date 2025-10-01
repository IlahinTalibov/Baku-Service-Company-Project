import { useEffect, useState } from "react";
import SwipperComponent from "../../ui/swipper-component/SwipperComponent";
import styles from "./blog.module.scss";
import arrow_right from "../../../assets/images/pages/blog/ArrowRightWhite.svg";
import HomeServices from "../../../pages/home/homeService/HomeService";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import LoadingComponent from "../../LodingComponent/LoadingComponent";

const BlogComponent = () => {
  const [allBlogs, setAllBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      try {
        const res = await HomeServices.AllBlogsData();
        if (res.status && Array.isArray(res.data)) {
          setAllBlogs(res.data);
        }
      } catch (error) {
        console.log(error, " data error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedLanguage]);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );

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

  const renderBlogItem = (item: any) => {
    return (
      <Link to={`/blogDetail/${item.id}`}>
        <div className={styles.blog_item} key={item.id}>
          <div className={styles.blog_image}>
            <img src={item.image} alt={item.title} />
          </div>
          <p>{item.date}</p>
          <div className={styles.title_btn}>
            <h3 className={styles.title}>{item.title}</h3>
            <Link to={`/blogDetail/${item.id}`}>
              <button className={styles.arrow_btn}>
                <img src={arrow_right} alt="arrow" />
              </button>
            </Link>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <section className="container">
      <SwipperComponent
        title={translations.blog}
        data={allBlogs.length > 0 ? allBlogs : allBlogs}
        renderItem={renderBlogItem}
      />
    </section>
  );
};

export default BlogComponent;
