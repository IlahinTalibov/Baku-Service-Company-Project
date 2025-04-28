import React from "react";
import VacanciesImages from "./VacanciesImages";
import VacanciesContent from "./VacanciesContent";
import VacanciesSlide from "./VacanciesSlide";

export default function VacanciesComponent() {
  return (
    <section className="container">
      <VacanciesImages />

      <VacanciesSlide />

      <VacanciesContent />
    </section>
  );
}
