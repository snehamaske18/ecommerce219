import React, { useRef } from 'react'

function Form1() {

    function handlsubmit(event){
        event.preventDefault();

        console.log("Form is submitted");
        console.log(name.current.value);
        console.log(email.current.value);
    }
    let name=useRef()

    let email=useRef()

  return (
    <div>
      <form action="" onSubmit={handlsubmit}>

        <input type="text" name="" id="" ref={name}  placeholder='Enter name'/>  <br />
        <input type="email" name="" placeholder='Enter email' id=""  ref={email} />  <br />
        <button>Submit</button>
      </form>
     
    </div>
  )
}

export default Form1
