import styles from "react";

function Greeting({ name }) {
  return (
    <div style={styles.box}>
      <h2>2️⃣ Stateless Component</h2>
      <p>Hello, {name}!</p>
    </div>
  );
}

export default Greeting;
