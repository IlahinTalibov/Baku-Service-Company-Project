import ContactSection from "../../components/shared/Contact/ContactSection";
import terms from "../../constants/terms";
import styles from "./Terms.module.scss";

const Terms = () => {
  return (
    <div id={styles.terms_page}>
      <section className={styles.warrant_terms}>
        <div className="container">
          <div className={styles.terms}>
            <h1 className={styles.terms_title}>Zəmanət şərtləri</h1>
            {terms.map((element: any, idx: number) => {
              return (
                <div key={idx}>
                  <h3 className={styles.text_title}>{element.title}</h3>
                  <ul className={styles.terms_list}>
                    {element.terms.map((el: any, i: number) => {
                      return <li key={i}>{el.text}</li>;
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  );
};

export default Terms;
