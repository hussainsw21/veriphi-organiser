import React, { useState } from "react";
import api from "../api/http";
import { loginOrganiser } from "../api/organizerApi";
import { useNavigate } from "react-router-dom";
import { setOrganiser } from "../auth/authStorage";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post(
        "/organiser/login",
        null, // since backend expects @RequestParam
        {
          params: { email, password },
        }
      );

      const organiserData = response.data;
      
      setOrganiser({email:organiserData.email, name:organiserData.name});
      
      setMessage(`Welcome ${response.data.name}`);
      console.log("Login successful:", response.data);
      
      navigate("/landing");
    } 
    
    catch (error) {
      if (error.response?.status === 401) {
        setMessage("Invalid email or password.");
      } else {
        setMessage("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className = "container"><h1>Veriphi</h1> 
      <div className="container">
        <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Organiser Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 border rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        
        <button
          onClick={() => navigate("/signup")}
          className="btn"
          type="button"
        >
          Sign Up
        </button>

        {message && <p className="mt-4 text-center">{message}</p>}
      </form>
    </div>
    </div>
  );
};

export default Login;
