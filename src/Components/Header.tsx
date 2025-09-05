import styles from "../app/page.module.css";

const Header = () => {
  return (
    <div className={styles.horizontalLineContainer}>
      <div className={styles.line}></div>
      <div className={styles.textContent}>Time 1.5Hr</div>
      <div className={styles.line}></div>
    </div>
  );
};

export default Header;
