import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { clearHistory, decrement, increment, reset } from './counterslice';
import './Counter2.css'
function Counter2()
{
const count=useSelector((state)=>state.counter.value)
const history=useSelector((state)=>state.counter.history)
const dispatch=useDispatch();
return(
    <div >
        <h1 >Counter App</h1>
        <div className='counter'>
         <h2>{count}</h2> 
        <button onClick={() => dispatch(increment())}>+</button>
        <button style={{marginLeft:"8px"}}onClick={() => dispatch(decrement())} disabled={count === 0}>
          -
        </button><br/>
        <button style={{marginTop:"20px"}}onClick={() => dispatch(reset())}>Reset</button>
        </div>
         <h3>History:</h3>
         
            <ul style={{listStyleType:"none"}}>
                {
            history.map((v,index)=>(
               <li
                 key={index}>
                 {v}
               </li>
            )
            )        
         }
          </ul>
          <button style={{width:"100px",height:"50px"}}onClick={()=>dispatch(clearHistory())}>Clear History</button>
    </div>
)
}

export default Counter2;