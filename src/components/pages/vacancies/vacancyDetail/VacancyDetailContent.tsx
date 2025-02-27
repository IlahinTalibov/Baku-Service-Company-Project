import React from "react";
import styles from "../Vacancies.module.scss";
import { Link } from "react-router-dom";

export default function VacancyDetailContent() {
  return (
    <div className={styles.vacancy_detail_container}>
      <h1>Müştəri xidmətləri üzrə operator</h1>

      <div>
        <h2>Vəzifə öhtəlikləri</h2>

        <ul>
          <li>
            Əmək haqqı dəyişikliyinin hesablanması və bank üzərindən yerində
            yetirilməsi
          </li>
          <li>
            Hesab və elektron qaimə-fakturaların yazılması və göndərilməsi
          </li>
          <li>
            Daxili mühasibatlıq sistemində köçürmələrin idarə edilməsi, nəzarəti
            və yoxlanılması
          </li>
          <li>Günlük elektron qaimə-fakturaların yoxlanması</li>
          <li>
            Vaxtı-vaxtında və lazımı qaydada təsdiqedici sənədlərin əldə
            olunması və təqdim edilməsini təmin etmək
          </li>
          <li>
            Daxil olan pul vasitələrinin, mal-material ehtiyatlarının və əsas
            vasitələrin tam uçotu və onların hərəkəti ilə bağlı əməliyyatların
            vaxtında mühasibat uçotunda əks etdirilməsini təmin etmək
          </li>
          <li>
            İlkın sənədlər və mühasibat yazışları əsasında vergi və mühasibat
            hesabatlarının tərtib olunması və qanunvericilikdə müyəyyən edilmiş
            müdət ərzində müvafiq orqanlara göndərilməsini həyata keçirmək
          </li>
          <li>
            Əvəzifəsi ilə əlaqədar məsələlər üçün sörüşləri cavablandırmaq
          </li>
          <li>İş prosesində məlumatların məxfiiliyinin saxlanılması</li>
          <li>
            Rəhbərlik tərəfindən göstərilən digər mühasibat və maliyyə
            tapşırıqlarının yerinə yetirilməsi
          </li>
        </ul>
      </div>

      <div>
        <h2>Namizəddə tələblər</h2>
        <ul>
          <li>
            Əli təhsil (maliyyə və ya mühasibatlıq üzrə təhsil üstünlükdür)
          </li>
          <li>
            Müvafiq sahə üzrə minimum 2 - 3 il iş təcrübəsi. Big 4 audit
            şirkətlərində təcrübə üstünlükdür
          </li>
          <li>
            Dil bilikləri – Azərbaycan dili - səlis, iŏngilis dili - orta
            seviyyədə
          </li>
          <li>
            1C 8.3 Mühasibat uçotu və Microsoft Office proqramlarını (Word,
            Excel) bilmek
          </li>
          <li>ACCA FA, PMS sertifikatlarının olması üstünlükdür</li>
        </ul>
      </div>

      <div>
        <h2>Şərtlər</h2>
        <ul>
          <li>
            İşçi Azərbaycan Respublikasının qanunvericiliyə əsasən işə götürülür
          </li>
          <li>İş vaxtı: həftə içi 5 gün, saat 09:00-dan - 18:00-dək</li>
          <li>6H – 1700 AZN Net, mukafat/bonuslar nəzərdə tutulub</li>
        </ul>
      </div>

      <p>
        Uyğun namizədlər “Qrafik dizayner” başlığı ilə  öz CV və
        portfoliolarını email ünvanına göndərə bilərlər.
      </p>

      <Link to={"/career/apply"} className={styles.apply_btn}>
        Müraciət
      </Link>
    </div>
  );
}
