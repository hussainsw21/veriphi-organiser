import { useState } from 'react';
import axios from "axios";
import { getOrganiser } from "../auth/authStorage";
import { useNavigate } from "react-router-dom";
function RegisterEvents() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    artist: "",
    category: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const organiser = getOrganiser();
      if (!organiser) {
        alert("You must be logged in to register an event.");
        return;
      }
      setLoading(true);

      const payload = {
        ...formData,
        organiser:{
          email: organiser.email
        }
      };
      const response = await axios.post("https://veriphi-backend.onrender.com/event/add", payload);

      if(response.status === 200){
        alert("Event registered successfully!");
        setFormData({ name: "", description: "", artist: "", category: "" });
        navigate("/landing");
      } 
      else {
        alert("Something went wrong while registering the event. Please try again.");
      }
    } 
    
    catch (error) {
      console.error("Error registering event:", error);
      alert("Failed to register event. Please try again.");
    } 
    
    finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-container">
      <h1 style={{ textAlign: "center" }}>Register New Event</h1>
      <form onSubmit={handleSubmit}>
        <label>Event Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Event Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Artist</label>
        <input
          name="artist"
          value={formData.artist}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">--Select--</option>
          <option value="Music">Music</option>
          <option value="Standup">Standup</option>
          <option value="Drama">Drama</option>
          <option value="Dance">Dance</option>
          <option value="Poetry">Poetry</option>
        </select>

        <button type="submit" className="btn">Register Event</button>
      </form>
    </div>
  );
}

export default RegisterEvents;
