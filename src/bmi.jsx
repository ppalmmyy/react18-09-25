import { useRef, useState } from "react";

function BmiText({bmi}){
    if (bmi < 18.5) {
    return (
      <div>
        <h1>Underweight</h1>
        <img src="/images.jpg" alt="Underweight icon" width="100" />
      </div>
    );
  }

  if (bmi > 30) {
    return (
      <div>
        <h1>Overweight</h1>
        <img src="/download.jpg" alt="Overweight icon" width="100" />
      </div>
    );
  }

  // Normal
  return (
    <div>
      <h1>Normal</h1>
      <img src="/makale-ici-1_1700140573614.jpg" alt="Normal icon" width="100" />
    </div>
  );
        
}

export default function Bmi() {
  const W_InputRef = useRef(null);
  const H_InputRef = useRef(null);
  const [bmi, setBmi] = useState(0.0);

  function CalculateBmi() {
    let W = parseFloat(W_InputRef.current.value);
    let H = parseFloat(H_InputRef.current.value) / 100; 
    setBmi(W/(H*H));
  }

  return (
    <>
      Weight: <input ref={W_InputRef} /> kg. <br />
      Height: <input ref={H_InputRef} /> cm. <br />
      <button onClick={CalculateBmi}>Calculate</button> <br />
      BMI: {bmi.toFixed(2)}
      <BmiText bmi={bmi} />
    </>
  );
}
