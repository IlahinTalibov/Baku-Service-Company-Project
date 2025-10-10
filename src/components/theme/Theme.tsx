import { useAppDispatch, useAppSelector } from "../../hooks/hook";
import { toggleTheme } from "../../redux/Slices/ThemeSlice";
import styles from "../../../src/layouts/Header/Header.module.scss";

export default function ThemeToggle() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);

  return (
    <button onClick={() => dispatch(toggleTheme())} className={styles.themeBtn}>
      {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
