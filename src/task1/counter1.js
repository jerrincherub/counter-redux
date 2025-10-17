import React, { useState } from 'react'
function Counter() {
    const [count, setCount] = useState(1);
    const Increment = () => {
        setCount(count + 1)
    }
    const Decrement = () => {
        if(count>0){
             setCount(count - 1)
        }
        else{
            setCount(0)
        }
       
    }
  
    return (
        <div className='container' style={{ width: "150px", height: "200px", border: "2px solid black", margin: "auto", marginTop: "30px", backgroundColor: "#FFDBBB", borderRadius: "10px" }}>
            <h3>COUNTER</h3>
            <button onClick={Increment} className='btn btn-success'
                style={{ marginTop: "20px" }}>Increment</button><br />
            <button onClick={Decrement} disabled={count===0} className='btn btn-success'
                style={{ marginTop: "10px" }}>Decrement</button><br />
            
            {count}
        </div>
    )
}
export default Counter;