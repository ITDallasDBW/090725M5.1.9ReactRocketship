import "./Counter.css";
import React, { useState } from "react";

function Counter() {
//Want to add + or - to [array]

function addPlus() {
    setArr(prevArr => [...prevArr, "+"])
}
function addMinus() {
    setArr(prevArr => [...prevArr, "-"])
}


const [arr, setArr] = useState([])
    return (
        <div>
        <button onClick={addMinus} className="countBtn">-</button>
        <button onClick={addPlus} className="countBtn">+</button>
        {arr.toString()}
        </div>

    )
}

export default Counter;
