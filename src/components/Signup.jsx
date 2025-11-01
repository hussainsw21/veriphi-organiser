// src/components/Signup.jsx
import React, { useState } from "react";
import { registerOrganiser } from "../api/organizerApi"; 
import { useNavigate } from "react-router-dom";
import {setOrganiser} from '../auth/authStorage';
const Signup = () => {
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contactNumber, setContactNumber] = useState(""); //latest-update
  const [contactPerson, setContactPerson] = useState(""); //latest-update
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const organiserObj = {
        name: orgName,
        email: email,
        contactNumber: contactNumber, //latest-update
        contactPerson: contactPerson  //latest-update
      };

      console.log("Sending signup request:", organiserObj, password);

      const response = await registerOrganiser(organiserObj, password);
      setOrganiser({ email: response.email, name: response.name });
      
      setMessage("Signup successful! Redirecting to login...");
      console.log("Signup response:", response);

      // redirect after success
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      console.error("Signup error:", error);
      setMessage(error.message || "Signup failed.");
    }
  };

  return (
    <div className="container">
      <form
        onSubmit={handleSignup}
        className="bg-white p-8 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Organiser Sign Up
        </h2>

        <input
          type="text"
          placeholder="Organization Name"
          className="w-full mb-4 p-2 border rounded"
          value={orgName}
          onChange={(e) => setOrgName(e.target.value)}
          required
        />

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

        <input
          type="tel"
          placeholder="Contact Number"
          className="w-full mb-4 p-2 border rounded"
          value={contactNumber}
          onChange={(e) => setContactNumber(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Contact Person"
          className="w-full mb-4 p-2 border rounded"
          value={contactPerson}
          onChange={(e) => setContactPerson(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Sign Up
        </button>

        {message && <p className="mt-4 text-center">{message}</p>}

        <button
          type="button"
          className="mt-4 w-full text-blue-600 hover:underline"
          onClick={() => navigate("/")}
        >
          Back to Login
        </button>
      </form>
    </div>
  );
};

export default Signup;
