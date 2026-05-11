import { useState } from "react";
import styles from "./StarRating.module.css";

export default function StarRating({ value = 0, onChange }) {
  const [hover, setHover] = useState(0);

  return (
    <div className={styles["star-row"]}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={
            styles.star + " " + (star <= (hover || value) ? styles.active : "")
          }
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
