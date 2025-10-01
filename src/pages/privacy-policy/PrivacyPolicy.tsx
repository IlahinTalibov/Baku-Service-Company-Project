import React, { useEffect, useState } from "react";
import styles from "./PrivacyPolicy.module.scss";
import { useSelector } from "react-redux";
import LoadingComponent from "../../components/LodingComponent/LoadingComponent";
import { RootState } from "../../redux/store";
import WarrantyServices from "../warrantyTerms/WarrantyTermsServices/WarrantyTermsServices";
export default function PrivacyPolicy() {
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
        const response = await WarrantyServices.Warrantry("64");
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
