import React, { useState } from 'react'
function Toggle()
    {
const [isOn,setIsOn]=useState(false)
const handleClick=()=>{
   setIsOn(!isOn)
}
return(
    <div>
        <h2>Toggle button</h2>
        <button style={{backgroundColor:"green",marginTop:"30px",width:"80px",color:"white"}} onClick={handleClick}>
            {isOn ? 'ON' : 'OFF'}
        </button>
    </div>
)
}
export default Toggle;