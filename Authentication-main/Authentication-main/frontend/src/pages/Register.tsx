import React, { useState } from 'react';
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBInput,
  MDBIcon,
  MDBCardTitle,
  MDBCardImage
}
from 'mdb-react-ui-kit';
import "./customStyle.css"
import Logo from '../assets/Code&Chill.png';
import { useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../redux/service/authApi.ts';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "USER", 
  });
  const navigate=useNavigate()
  const [registerUser, { isLoading, isError, error, isSuccess }] = useRegisterUserMutation();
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
      const result = await registerUser(formData).unwrap();
      console.log("Registration successful:", result);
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

            <MDBRow>
              <MDBCol col='6'>
                <MDBInput wrapperClass='mb-4' label='First name' name='firstName'   type='text'   value={formData.firstName}
            onChange={handleChange}/>
              </MDBCol>

              <MDBCol col='6'>
                <MDBInput wrapperClass='mb-4' name='lastName'  label='Last name'  type='text'  value={formData.lastName}
            onChange={handleChange}/>
              </MDBCol>
            </MDBRow>
    
            <MDBInput wrapperClass='mb-4' name='email'  label='Email' type='email'  value={formData.email}
            onChange={handleChange}/>
            <MDBInput wrapperClass='mb-4' name='password'  label='Password'  type='password'  value={formData.password}
            onChange={handleChange}/>

         

            <MDBBtn  type="submit" className='w-100 mb-4' size='lg'  disabled={isLoading} >         
               {isLoading ? "Registering..." : "Sign up"}
            </MDBBtn>
            {isError && <p style={{ color: "red" }}>Error: {error?.data?.message || "Something went wrong!"}</p>}
            {isSuccess && <p style={{ color: "green" }}>Registration successful!</p>}
            </form>
            <div className="text-center">

              <p>or sign in :</p>

              <MDBBtn  type="button" onClick={()=>navigate('/')} className='w-80 mb-4' color='secondary' size='lg'>sign in</MDBBtn>

            </div>
            
          </MDBCardBody>
        </MDBCard>

      </MDBCol>

    </MDBRow>

  </MDBContainer>
 )
}

export default Register