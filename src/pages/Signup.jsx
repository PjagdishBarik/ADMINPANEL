import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Signup = () => {

  const { signup } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    signup(form.email, form.password);
    navigate("/login");
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow w-80 space-y-4">

        <h2 className="text-xl font-bold text-center">Signup</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          onChange={(e)=>setForm({...form,email:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
          onChange={(e)=>setForm({...form,password:e.target.value})}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Signup
        </button>

      </form>
    </div>
  );
};

export default Signup;