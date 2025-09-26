import styles from "./Span.module.css";


export default function Span({ children, variante}) {
  return  <span className={ variante == "normale" ? styles.text : styles.completed}>{children}</span>;
}


