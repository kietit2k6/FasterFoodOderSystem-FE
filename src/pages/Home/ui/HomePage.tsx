import { Link } from "react-router"
import styles from "./HomePage.module.scss"
import { useTheme } from "@/shared/config";
export default function HomePage() {
  const { toggleTheme } = useTheme();
  return (
    <>
    <h1 className={styles.title}>HomePage</h1>
    <button onClick={toggleTheme}>theme</button>
    <Link to = {"/login"}> LoginPage</Link>
    </>
  );
};
