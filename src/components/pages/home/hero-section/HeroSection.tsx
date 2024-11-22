import Button from "../../../shared/Button/MainButton";
import styles from "./HeroSection.module.scss";
import hero_anime1 from "../../../../assets/images/pages/home/hero-section//1.svg";
import hero_anime2 from "../../../../assets/images/pages/home/hero-section/2.svg";
import hero_anime3 from "../../../../assets/images/pages/home/hero-section/3.svg";
const HeroSection = () => {
  return (
    <section id={styles.hero_section}>
      <div className={styles.animation_shapes}>
        <div className={styles.shape1}>
          <img src={hero_anime1} alt="" />
        </div>
        <div className={styles.shape2}>
          <img src={hero_anime2} alt="" />
        </div>
        <div className={styles.shape3}>
          <img src={hero_anime3} alt="" />
        </div>
        <div className={styles.shape4}>
          <img src={hero_anime1} alt="" />
        </div>
        <div className={styles.shape5}>
          <img src={hero_anime2} alt="" />
        </div>
        <div className={styles.shape6}>
          <img src={hero_anime3} alt="" />
        </div>
      </div>
      <div className="container">
        <div className={styles.hero_section}>
          <div className={styles.hero_section_content}>
            <h1 className={styles.hero_title}>
              Etibarlı xidmət sizin seçiminiz!
            </h1>
            <div className={styles.hero_info}>
              <p className={styles.hero_text}>
                Hər hansı avadanlığınız nasaz işləyir?
              </p>
            </div>
            <div className={styles.hero_button}>
              <Button className={styles.hero_btn} text="Müraciət et"></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
