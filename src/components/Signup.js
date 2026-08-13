import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = (props) => {
 const [credentials, setCredentials] = useState({
    name:"",
    email: "",
    password: "",
    cpassword: ""
  });

  const navigate = useNavigate();

  const onchange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
  };
 const {name,email,password,cpassword}=credentials;
  const handlesubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/auth/createuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const json = await response.json();
    console.log(json);

    if (json.success) {
      localStorage.setItem("token", json.authtoken);
     props.showalert("Account created successfully", "success");
      navigate("/");
    } else {
     props.showalert("Invalid Details", "danger");
    }
  };


  return (

      <div className="container mt-3">
        <h2>Create an account to use iNotebook</h2>
      <form onSubmit={handlesubmit}>

        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            
            onChange={onchange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="email1"
            name="email"
            
            onChange={onchange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="Password" className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            id="Password"
            name="password"
            
            onChange={onchange}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="cPassword" className="form-label">
           Confirm Password
          </label>
          <input
            type="password"
            className="form-control"
            id="cPassword"
            name="cpassword"
           
            onChange={onchange}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}

export default Signup
