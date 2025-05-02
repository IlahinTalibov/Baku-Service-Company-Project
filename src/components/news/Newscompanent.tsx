import React, { useEffect, useState } from "react";
import NewsServices from "../../pages/news/newsServices/newsServices";
import { Link } from "react-router-dom";
import styles from "./news.module.scss";
import SwipperComponent from "../ui/swipper-component/SwipperComponent";
import arrow_right from "../../assets/images/pages/blog/ArrowRightWhite.png";

interface NewsItem {
    id: number;
    cover_image: string;
    name: string;
    description: string;
    slug: string;
}

interface NewsComponentState {
    news: NewsItem[];
}
const NewsComponent = () => {
    const [news, setNews] = useState<NewsItem[]>([]);

    const fetchData = async () => {
        try {
            const response = await NewsServices.Getnews();
            setNews(response.data.data); // News data-ya yazılır
            console.log("news", news);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    useEffect(() => {
        console.log("Updated news:", news); // `news` state-i yeniləndikdən sonra bu `console.log`-u görəcəksiniz
    }, [news]);

    const renderNewsItem = (item: any) => {
        return (
            <div className={styles.news_item} key={item.id}>
                <div className={styles.news_image}>
                    <img src={item.cover_image} alt={item.name} /> {/* cover_image istifadə olunur */}
                </div>

                <div className={styles.title_btn}>
                    <h3>{item.name}</h3> {/* name göstərilir */}
                    <p className={styles.description}>{item.description}</p> {/* description göstərilir */}
                    <Link to={`/newsDetail/${item.slug}`}> {/* slug istifadə olunur */}
                        <button className={styles.arrow_btn}>
                            <img src={arrow_right} alt="arrow" />
                        </button>
                    </Link>
                </div>
            </div>
        );
    };

    return (
        <div className="container">
            <SwipperComponent
                title={"News"}
                data={news.length > 0 ? news : []} // Data ilə `SwipperComponent`i çağırırıq
                renderItem={renderNewsItem} // renderItem funksiyasını istifadə edirik
                slidesPerView={3}
            />
        </div>
    );
};

export default NewsComponent;
