import React, { useState } from "react";
import style from "../product-detail/productDetail.module.scss";
import star_icon from "../../assets/images/product-detail/starIcon.svg";
import start_icon_fill from "../../assets/images/product-detail/starIconFill.svg";
import close_btn from "../../assets/images/product-detail/CloseButton.svg";

export default function Comments({ isModalOpen, setIsModalOpen }: any) {
  const [visibleComments, setVisibleComments] = useState(6);

  const comments = [
    {
      id: 1,
      text: "Məhsulu aldım. Çox bəyəndim. Tövsiyyə edirəm. Yenidən alacağam.",
      date: "28 Dekabr 2024",
      rating: 4,
    },
    {
      id: 2,
      text: "Çox keyfiyyətli məhsuldur.",
      date: "25 Dekabr 2024",
      rating: 5,
    },
    {
      id: 3,
      text: "Qiymətinə görə çox yaxşıdır.",
      date: "20 Dekabr 2024",
      rating: 4,
    },
    {
      id: 4,
      text: "Yenidən sifariş verəcəyəm.",
      date: "15 Dekabr 2024",
      rating: 5,
    },
    {
      id: 5,
      text: "Çatdırılma sürətli idi.",
      date: "10 Dekabr 2024",
      rating: 4,
    },
    {
      id: 6,
      text: "Bir az daha yaxşı ola bilərdi.",
      date: "5 Dekabr 2024",
      rating: 3,
    },
    {
      id: 7,
      text: "Tövsiyyə etmirəm.",
      date: "1 Dekabr 2024",
      rating: 2,
    },
    {
      id: 8,
      text: "Məhsulu aldım. Çox bəyəndim. Tövsiyyə edirəm. Yenidən alacağam.",
      date: "28 Dekabr 2024",
      rating: 4,
    },
    {
      id: 9,
      text: "Çox keyfiyyətli məhsuldur.",
      date: "25 Dekabr 2024",
      rating: 5,
    },
    {
      id: 10,
      text: "Qiymətinə görə çox yaxşıdır.",
      date: "20 Dekabr 2024",
      rating: 4,
    },
    {
      id: 11,
      text: "Yenidən sifariş verəcəyəm.",
      date: "15 Dekabr 2024",
      rating: 5,
    },
    {
      id: 12,
      text: "Çatdırılma sürətli idi.",
      date: "10 Dekabr 2024",
      rating: 4,
    },
    {
      id: 13,
      text: "Bir az daha yaxşı ola bilərdi.",
      date: "5 Dekabr 2024",
      rating: 3,
    },
    {
      id: 14,
      text: "Tövsiyyə etmirəm.",
      date: "1 Dekabr 2024",
      rating: 2,
    },
  ];

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const loadMoreComments = () => {
    setVisibleComments((prev) => prev + 6);
  };

  return (
    <>
      <div className={`${style.modal} ${isModalOpen ? style.open : ""}`}>
        <div className={style.modal_content}>
          <div className={style.modal_header}>
            <h2>Rəylər</h2>
            <button className={style.close_modal_btn} onClick={toggleModal}>
              <img src={close_btn} alt="close button" />
            </button>
          </div>

          <div className={style.icon_text}>
            <span>4.5/10 rəy</span>
            <img src={start_icon_fill} />
            <img src={start_icon_fill} />
            <img src={start_icon_fill} />
            <img src={start_icon_fill} />
            <img src={star_icon} />
          </div>

          <div className={style.comments_container}>
            {comments.slice(0, visibleComments).map((comment) => (
              <div key={comment.id}>
                <div className={style.icon_text}>
                  {[...Array(comment.rating)].map((_, i) => (
                    <img key={i} src={start_icon_fill} />
                  ))}
                  {[...Array(5 - comment.rating)].map((_, i) => (
                    <img key={i} src={star_icon} />
                  ))}
                </div>

                <p className={style.comment_text}>{comment.text}</p>
                <p className={style.comment_date}>{comment.date}</p>
              </div>
            ))}
          </div>

          {visibleComments < comments.length && (
            <button className={style.more_btn} onClick={loadMoreComments}>
              <span>Daha çox</span>
            </button>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className={style.overlay} onClick={toggleModal}></div>
      )}
    </>
  );
}
