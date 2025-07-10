import React, { useEffect, useState } from "react";
import styles from "./WarrantyTerms.module.scss";
import WarrantyServices from "../../../pages/warrantyTerms/WarrantyTermsServices/WarrantyTermsServices";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
export default function WarrantyTermsComponent() {
  const [warrantyText, setWarrantyText] = useState<string | null>(null);
  const [warrantyTitle, setWarrantyTitle] = useState<string | null>(null);

  useEffect(() => {
    const fetchWarranty = async () => {
      try {
        const response = await WarrantyServices.Warrantry("62");
        setWarrantyText(response.data[0].text);
        setWarrantyTitle(response.data[0].name);
      } catch (error) {
      }
    };

    fetchWarranty();
  }, []);

  return (
    <section className="container">
      <div className={styles.terms_container}>

        {warrantyText ? (
          <>
            {warrantyTitle && <h1>{warrantyTitle}</h1>}
            <div dangerouslySetInnerHTML={{ __html: warrantyText }} />
          </>
        ) : (
          <LoadingComponent bgColor="white" />
        )}
      </div>
    </section>
  );
}
