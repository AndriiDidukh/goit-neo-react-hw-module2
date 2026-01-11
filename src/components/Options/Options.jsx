import styles from "./Options.module.css";

const Options = ({ totalFeedback, onUpdate, onReset }) => {
  return (
    <div>
      <button className={styles.goodButton} onClick={() => onUpdate("good")}>
        Good
      </button>
      <button
        className={styles.neutralButton}
        onClick={() => onUpdate("neutral")}
      >
        Neutral
      </button>
      <button className={styles.badButton} onClick={() => onUpdate("bad")}>
        Bad
      </button>
      {totalFeedback ? <button onClick={() => onReset()}>Reset</button> : false}
    </div>
  );
};

export default Options;
