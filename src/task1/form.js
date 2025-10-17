import React, { useState } from 'react'
function Form() {
    const [data, setData] = useState({
        name: '',
        email: ''
    })
     const [message,setMessage]=useState('')
    const [submittedData, setSubmittedData] = useState(null)
    const handleSubmit = (event) => {
        event.preventDefault();
         if (!data.name && !data.email ) {
            setMessage("Please enter all field")
          }
         else if (!data.name) {
             setMessage("Name field is required")
         }
         else if (!data.email) {
              setMessage("Email field is required")
          }
       

          else {
             setMessage('')
              setSubmittedData(data)
        setData({ name: '', email: '' })
          }
      
     }
    return (
        <div className='container pt-5'
            style={{ width: "300px", height: "320px", borderRadius: "5px",
             margin: "auto", padding: "10px", marginTop: "40px" ,textAlign:"left"}}>
                <h1 style={{textAlign:"center",color:"darkviolet"}}>Register form</h1>
            <form onSubmit={handleSubmit}>
                <div className='mb-2'>
                    <label htmlFor='name' style={{textAlign:"left"}}>Name</label>
                    <input type='text' placeholder='Enter name'style={{marginLeft:"35px",
                    margin:"10px",width:"90%",height:"30px"}}
                        onChange={e => setData({ ...data, name: e.target.value })} />
                </div>
                <div className='mb-2'>
                    <label htmlFor='email'>Email</label>
                    <input type='email' placeholder='Enter Email' style={{marginLeft:"40px",
                    margin:"10px",width:"90%",height:"30px"}}
                        onChange={e => setData({ ...data, email: e.target.value })}
                    />
                </div>
                 {message}
                <button type='submit'style={{marginLeft:"60px",backgroundColor:"darkviolet",
                    width:"60%",color:"white",height:"40px",fontSize:"20px",marginTop:"10px",borderRadius:"5px"}} 
                    className='btn btn-success'>Submit</button>
                     
            </form>
            {submittedData&&(
                <div style={{fontWeight:"bold"}}>
                    <p>Submitted data</p>
                    <p><strong>Name:</strong>{submittedData.name}</p>
                    <p><strong>Email:</strong>{submittedData.email}</p>
                    </div>

            )}
        </div>
    )

}
export default Form;