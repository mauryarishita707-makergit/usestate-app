import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
 

function Counter()
 {
  let[count, setCount]=useState(0)
  //let count = 0
  function changeCounter()
  {
    //count = count +1
    setCount(count +1)
    console.log(count);
  }

 return(
  <>
  <h1>Counter: {count}</h1>
  <button onClick={()=>{changeCounter()}}>+ 1</button>
  </>
 )
 }

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Counter/>
)

//on button click change text color in react