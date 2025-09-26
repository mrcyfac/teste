import Button from "../Button/Button";
import Span from "../Span/Span"; // importa o seu novo componente
import styles from "./Item.module.css";

export default function Item({ item, onToggle, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <Button text="✅" onClick={() => onToggle?.(item.id)} />
        
        <Span variante={item.completed  ? "" : "normale"}>
          {item.text}
        </Span>
        
        <Button
          text="🗑️"
          variante="excluir"
          onClick={() => onDelete?.(item.id)}
        />
      </div>
    </div>
  );
}
