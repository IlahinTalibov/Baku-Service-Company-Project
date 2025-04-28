import React from "react";
import styles from "./ServiceSolutions.module.scss";
import heroImg from "../../../assets/images/pages/blog/bg.png";

export default function ServiceSolutionsComponent() {
  return (
    <section className="container">
      <img className={styles.hero_img} src={heroImg} />

      <div className={styles.service_solutions_content}>
        <h2>Güzəştli servis xidməti</h2>

        <div>
          <p className={styles.title}>Hörmətli Müştərimiz! </p>

          <p>
            İlk növbədə Baku Electronics-in rəsmi Servis Mərkəzi olan Baku
            Service Company-ni seçdiyiniz və məhz bizim Müştəri olduğunuz üçün
            Sizə öz dərin minnətdarlığımızı bildiririk.
          </p>

          <span>
            Sizə zəmanəti bitmiş cihazlara göstərilən servis xidmətlərinə görə
            Pulsuz 20% endirimi olan Standart 30% endirimi olan Silver 50%
            endirimi olan Gold kartlarını təqdim edirik! Bütün servis xidmətləri
            professional peşəkarlar tərəfindən qısa bir zamanda aparılır. Təmir
            zamanı tam orjinal ehtiyat hissələrindən istifadə olunur və görülən
            işlərə 6 aydan 12 ayadək zəmanət verilir. Müraciət zamanı kartınızı
            təqdim edin və güzəştlərdən yararlanın! Eyni zamanda zəmanət müddəti
            bitən cihazlarınıza az bir məbləğ (45-50 AZN) ödəməklə 2 illik (24
            ay) əlavə zəmanət əldə edə bilərsiniz. Əlavə zəmanət müddəti ərzində
            Sizə tam olaraq ödənişsiz servis xidməti göstəriləcək. Daha ətraflı
            və Sizi maraqlandıran məlumatlar üçün: 012143 (daxili 3), 0554143900
          </span>
        </div>

        <button>Müraciət et</button>
      </div>
    </section>
  );
}
