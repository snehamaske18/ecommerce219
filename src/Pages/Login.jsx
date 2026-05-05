import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';

import { NavLink, useNavigate } from 'react-router-dom';
function Login() {


  let [name, setname]=useState("")
  let [password, setpassword]=useState("")

  //  localStorage.setItem("islogeedin", "false")

  let [msg, setmsg]=useState(false)
    let nav=useNavigate()

    function loginuser(e){

      e.preventDefault();

      // let user=localStorage.getItem([user)

      let user=JSON.parse(localStorage.getItem("user"));
        

      if(name==user.name && password==user.password){

        localStorage.setItem("islogeedin", "true")
     nav("/")
      }

      else{
       
        setmsg(true)
      }

    }
  return (
    <div>

        <h1>Login Form</h1>
         <Form  onSubmit={loginuser}>

          {msg && <p  style={{color:"red"}}>Invalid credentials!!!</p>}

               <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>User Name</Form.Label>
        <Form.Control type="text" placeholder="name"   onChange={(e)=>{setname(e.target.value)}} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="password"    onChange={(e)=>{setpassword(e.target.value)}} />
      </Form.Group>
    
    <button>Submit</button>
    <h3>If You don't have account please <NavLink to={"/register"}>Register</NavLink></h3>
    </Form>
    </div>
  )
}

export default Login
