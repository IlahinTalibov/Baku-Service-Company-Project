import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/hook";
import { toggleTheme } from "../../redux/Slices/ThemeSlice";
import styles from "../../../src/layouts/Header/Header.module.scss";

export default function ThemeToggle() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  const [isOn, setIsOn] = useState(theme === "dark");

  const handleToggle = () => {
    setIsOn(!isOn);
    dispatch(toggleTheme());
  };

  return (
    <div className={styles.themeToggleWrapper}>
      <button 
        onClick={handleToggle} 
        className={`${styles.toggleSwitch} ${isOn ? styles.on : styles.off}`}
      >
        <span className={styles.slider}></span>
      </button>
    </div>
  );
}