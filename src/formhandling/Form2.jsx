import React, { useState } from 'react'

function Form2() {

let [name, setname]=useState("");
let [email, setemail]=useState("");

function handlesubmit(e){
    e.preventDefault();

    console.log(name);
    console.log(email);   
    
    // let user={
    //     name,
    //     email
    // }


}
  return (
    <div>
      
       <form action="" onSubmit={handlesubmit} >

        <input type="text" name="" id=""   placeholder='Enter name'   onChange={(e)=>{setname(e.target.value)}}/>  <br />
        <input type="email" name="" placeholder='Enter email' id=""  onChange={(e)=>{setemail(e.target.value)}}  />  <br />
        <button>Submit</button>
      </form>

      <h1>{name}</h1>
    </div>
  )
}

export default Form2
