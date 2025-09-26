import styles from "./Form.module.css";

export default function Form({children, handleSubmit}) {
 
  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {children}
    </form>
  );
}
