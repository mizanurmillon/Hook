import { useEffect } from "react";

function Counter({counter ,data }) {

    const handleCounter = () => {
        console.log("Counter button clicked");
    }

    useEffect(() => {
        handleCounter();
    },[])

    const handleData = () => {
        console.log("Data button clicked");
    }

    useEffect(() => {
        handleData();
    },[data])


    return(
        <div>
            <h2>Counter Component {counter}</h2>
            <h2>Data: {data}</h2>
        </div>
    )
}

export default Counter;