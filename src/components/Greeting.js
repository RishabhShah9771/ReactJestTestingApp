import { useState } from "react";
import Output from "./Output";

const Greeting = () => {
  const [changedText, setChangedText] = useState();

  const changeTextHandlerFunction = () => {
    setChangedText(true);
  };
  return (
    <div>
      <h1>Hello World!</h1>
      {!changedText && <Output> greeting component!</Output>}
      {changedText && <Output> Text Updated!</Output>}
      <button onClick={changeTextHandlerFunction}>changeText</button>
    </div>
  );
};
export default Greeting;
