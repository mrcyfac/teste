import styles from "./Button.module.css";
export default function Button ({ text, type = "button", onClick, variante}) {

  return (
 
     <button  type={type} className={ variante == "normal" ? 
      styles.button : variante == "excluir" ? 
      styles.deleteButton : styles.checkButton}  onClick={onClick} > {text}
    </button>
  );

};

