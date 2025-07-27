import { useEffect, useState } from "react";
import Counter from "./Counter";

function App() {
  const [count, setCount] = useState(0);
  const [buttonClicked, setButtonClicked] = useState(0);
  const [data, setData] = useState(0);

  function callOnce() {
    console.log("useEffect called");
  }

  function counterFunction(){
    console.log("counterFunction", count);
  }

  // counterFunction();

  useEffect(()=>{
    // callOnce();
    counterFunction();
  },[count])

  

  return (
    <div>
      <h2> useEffect Hook</h2>
      <button onClick={()=>setCount(count+1)}>Counter {count}</button><hr />
      <Counter counter={buttonClicked} data={data} />
      <button onClick={()=>setButtonClicked(buttonClicked+1)} >Click Button</button>
      <button onClick={()=>setData(data+1)}>Data</button>
    </div>
  );
}

export default App;
