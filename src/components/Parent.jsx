import React, { useState } from "react";
import Mid from "./Mid";

function Parent() {
  const [value1, setValue1] = useState("");
  const [value2, setValue2] = useState("");

  return (
    <div>
      <h1>Parent</h1>

      <input
        value={value1}
        onChange={(e) => setValue1(e.target.value)}
      />

      <input
        value={value2}
        onChange={(e) => setValue2(e.target.value)}
      />

      <Mid value1={value1} value2={value2} />
    </div>
  );
}

export default Parent;