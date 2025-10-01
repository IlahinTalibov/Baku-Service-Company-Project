import { useEffect, useState } from "react";
import NewsServices from "../../pages/news/newsServices/newsServices";
import { Link } from "react-router-dom";
import styles from "./news.module.scss";
import SwipperComponent from "../ui/swipper-component/SwipperComponent";
import arrow_right from "../../assets/images/pages/blog/ArrowRightWhite.png";
import LoadingComponent from "../LodingComponent/LoadingComponent";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

interface NewsItem {
  id: number;
  cover_image: string;
  name: string;
  description: string;
  slug: string;
}
const NewsComponent = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await NewsServices.Getnews();
      setNews(response.data.data);
      console.log("news", news);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
  useEffect(() => {
    console.log("Updated news:", news);
  }, [news]);
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  if (loading) {
    return <LoadingComponent baseColor="#fff" />;
  }

  const renderNewsItem = (item: any) => {
    return (
      <div className={styles.news_item} key={item.id}>
        <div className={styles.news_image}>
          <img src={item.cover_image} alt={item.name} />{" "}
        </div>
        <div className={styles.title_btn}>
          <h3>{item.name}</h3>
          <Link to={`/newsDetail/${item.slug}`}>
            {" "}
            <button className={styles.arrow_btn}>
              <img src={arrow_right} alt="arrow" />
            </button>
          </Link>
        </div>
        <p className={styles.description}>{item.description}</p>{" "}
      </div>
    );
  };

  return (
    <div className="container">
      <SwipperComponent
        title={translations.news}
        data={news.length > 0 ? news : []}
        renderItem={renderNewsItem}
        slidesPerView={3}
      />
    </div>
  );
};

export default NewsComponent;
