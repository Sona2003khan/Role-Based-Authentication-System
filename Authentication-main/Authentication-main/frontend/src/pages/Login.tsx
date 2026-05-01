import React, { useState } from 'react';
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBInput,
  MDBCardImage,
}
from 'mdb-react-ui-kit';
import "./customStyle.css"
import Logo from '../assets/Code&Chill.png';
import { useNavigate } from 'react-router-dom';
import { useLoginUserMutation } from '../redux/service/authApi.ts';
const Login = () => {
  const [formData, setFormData] = useState({
      email: "",
      password: "",
    });
    const navigate=useNavigate()
      const [loginUser, { isLoading, isError, error, isSuccess }] = useLoginUserMutation();
      const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
          ...prevData,
          [name]: value,
        }));
      };

      const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          try {
            const result = await loginUser(formData).unwrap();
            console.log("Login successful:", result);
          } catch (err) {
            console.error("Registration failed:", err);
          }
        };
    
  return (
    <MDBContainer fluid className='p-4 custom-container'>

    <MDBRow>

      <MDBCol md='6' className='mt-5 text-center text-md-start d-flex flex-column justify-content-center'>

        <h1 className="my-5 display-3 fw-bold ls-tight px-3">
          Authentication <br />
          <span className="text-primary">Tutorial</span>
        </h1>

        <p className='px-3' style={{color: 'hsl(217, 10%, 50.8%)'}}>
        This tutorial demonstrates how to build a Role-Based Authentication System using Spring Boot, Spring Security, and JWT on the backend, paired with a React TypeScript frontend using Redux Toolkit, Redux Toolkit Query, and React Bootstrap.
        You'll learn how to implement user registration, login, token-based authentication, and role-based access control, creating a secure and responsive application.
        </p>

      </MDBCol>

      <MDBCol md='6'>

        <MDBCard className='my-5'>
            <MDBCardImage className='mt-5' src={Logo} width={80} style={{
                                                                            display: 'block',
                                                                            margin: '0 auto',
                                                                            borderRadius: '50%',
                                                                        }} />
          <MDBCardBody className='p-5'>
          <form onSubmit={handleSubmit}>


            <MDBInput name='email' wrapperClass='mb-4' label='Email'  type='text' value={formData.email}
            onChange={handleChange}/>
            <MDBInput name="password" wrapperClass='mb-4' label='Password' type='password' value={formData.password}
            onChange={handleChange}/>
         

            <MDBBtn type='submit' className='w-100 mb-4' size='lg' disabled={isLoading}> {isLoading ? "Loging in..." : "Sign in"}</MDBBtn>
          </form>
            <div className="text-center">

              <p>or sign up :</p>

              <MDBBtn onClick={()=>navigate('/register')} className='w-80 mb-4' color='secondary' size='lg'>sign up</MDBBtn>

            </div>

          </MDBCardBody>
        </MDBCard>

      </MDBCol>

    </MDBRow>

  </MDBContainer>
  )
}

export default Login