import React, { useEffect, useState } from "react";
import styles from "./WarrantyTerms.module.scss";
import WarrantyServices from "../../../pages/warrantyTerms/WarrantyTermsServices/WarrantyTermsServices";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
export default function WarrantyTermsComponent() {
  const [warrantyText, setWarrantyText] = useState<string | null>(null);
  const [warrantyTitle, setWarrantyTitle] = useState<string | null>(null);
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const fetchWarranty = async () => {
      try {
        const response = await WarrantyServices.Warrantry("62");
        setWarrantyText(response.data?.text);
        setWarrantyTitle(response.data?.name);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };

    fetchWarranty();
  }, [selectedLanguage]);

  if (loading) {
    return <LoadingComponent baseColor="#fff" />;
  }

  return (
    <section className="container">
      <div className={styles.terms_container}>
        {warrantyText ? (
          <>
            {warrantyTitle && <h1>{warrantyTitle}</h1>}
            <div dangerouslySetInnerHTML={{ __html: warrantyText }} />
          </>
        ) : null}
      </div>
    </section>
  );
}
