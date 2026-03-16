import { useState } from "react";
import api from "../../api/axios";

function Signup(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("student");

  const signup = async ()=>{

    await api.post("/auth/signup",{
      name,
      email,
      password,
      role
    });

    alert("Account created");

    window.location="/";
  };

  return(

    <div className="flex justify-center items-center h-screen">

      <div className="p-6 shadow rounded w-80">

        <h2 className="font-bold text-xl mb-4">
          Signup
        </h2>

        <input
          placeholder="Name"
          className="border p-2 w-full mb-2"
          onChange={e=>setName(e.target.value)}
        />

        <input
          placeholder="Email"
          className="border p-2 w-full mb-2"
          onChange={e=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-2"
          onChange={e=>setPassword(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-4"
          onChange={e=>setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={signup}
          className="bg-green-500 text-white w-full py-2 rounded"
        >
          Signup
        </button>

      </div>

    </div>
  );
}

export default Signup;