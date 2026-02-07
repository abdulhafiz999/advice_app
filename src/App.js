// import { useState } from "react";

import { useEffect, useState } from "react";
import "./styles.css";

function App() {
  const [advice, setAdvice] = useState("No advice");
  const [counter, setCounter] = useState(0);
  const [loading, setLoading] = useState(false);

  console.log(counter);

  const url = "https://api.adviceslip.com/advice";

  async function getAdvice() {
    setLoading(true);
    const response = await fetch(url);

    const data = await response.json();

    setAdvice(data.slip.advice);
    setCounter((c) => c + 1);
    setLoading(false);
  }

  useEffect(() => {
    getAdvice;
  });

  return (
    <div className="body-bg">
      <h2>An advice App</h2>
      <p className="advice">{loading ? "Advice Loading" : `${advice}`}</p>
      {/* <p>{advice}</p> */}

      <p>
        You have read <strong>{counter}</strong> advices on the app so far
      </p>
      <button onClick={getAdvice}>Get Advice</button>
    </div>
  );
}

export default App;
