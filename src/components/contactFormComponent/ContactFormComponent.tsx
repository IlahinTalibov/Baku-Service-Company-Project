import Button from "../shared/Button/MainButton";
import styles from "./contactFormComponent.module.scss";

function ContactFormComponent() {
  return (
    <div className={styles.contact_form}>
      <form action="" className={styles.form}>
        <div
          className={`${styles.input_control} ${styles.name_surname_container}`}
        >
          <input type="text" name="name" id="name" placeholder="Ad" />
          <input type="text" name="surname" id="surname" placeholder="Soyad" />
        </div>
        <div className={styles.input_control}>
          <input type="email" name="email" id="email" placeholder="E-poct" />
        </div>
        <div className={styles.input_control}>
          <select className={styles.country_code}>
            {["+994", "+90", "+1", "+44"].map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
          <input type="number" name="number" id="number" />
        </div>
        <div className={styles.input_control}>
          <textarea
            name="message"
            id="message"
            placeholder="Muraciet"
          ></textarea>
        </div>
        <div className={styles.send_button}>
          <Button className={styles.send_btn} text="Göndər"></Button>
        </div>
      </form>
    </div>
  );
}

export default ContactFormComponent;
