import React from "react";
import Fin from "./Fin";

function Mid({ value1, value2 }) {
  const sum = Number(value1) + Number(value2);

  return (
    <div>
      <h2>Mid</h2>
      <p>Sum: {sum}</p>

      <Fin value1={value1} value2={value2} />
    </div>
  );
}

export default Mid;