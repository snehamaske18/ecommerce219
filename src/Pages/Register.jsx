import React from 'react'
import Form from 'react-bootstrap/Form';
import { useForm } from 'react-hook-form';
import { NavLink, useNavigate } from 'react-router-dom';
function Register() {


  let {handleSubmit, register, reset}=useForm()

let nav=useNavigate()
    function res(user){

      console.log(user);
      
      localStorage.setItem("user", JSON.stringify(user))
 
     nav("/login")

    }

  return (
    <div>
      <h1>Registration form</h1>

        <Form  onSubmit={handleSubmit(res)}  style={{width:"50%"}} >

               <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>User Name</Form.Label>
        <Form.Control type="text" placeholder="name" {...register("name")} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="name@example.com"  {...register("email")} />
      </Form.Group>

       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="password"  {...register("password")} />
      </Form.Group>

       <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Contact </Form.Label>
        <Form.Control type="number" placeholder="number"  {...register("contact")} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Address</Form.Label>
        <Form.Control as="textarea" rows={3}   {...register("address")} />
      </Form.Group>
    
    <button>Submit</button>
    <h3>If You already Registred Please <NavLink to={"/login"}>Login</NavLink></h3>
    </Form>
    </div>
  )
}

export default Register
