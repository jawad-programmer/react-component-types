import { memo } from "react";
const PureDisplay = memo(function PureDisplay({ value }) {
  console.log("Pure Component rendered");
  return (
    <div>
      <h2>4️⃣ Pure Component</h2>
      <p>Value: {value}</p>
    </div>
  );
});

export default PureDisplay