
import axios from "axios";
import { useState } from "react";

const Login = () => {
    const [email,setEmail]=useState("shwetha@gmail.com");
    const [password,setPassword]=useState("Shwetha@123");

    const handleLogin=async()=>{
        const response=await axios.post("http://localhost:7777/login",{
            email,
            password
        })
    }
    return (
        <div className="flex justify-center my-10">
  <div className="card bg-neutral text-neutral-content w-96">
    <div className="card-body items-center text-center">
      <h2 className="card-title">Login to DevTinder</h2>
      <div className="w-full text-start">
  <label htmlFor="email" className="block mb-1">Email</label>
  <input
    id="email"
    type="email"
    className="input w-full text-base-content"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>
      <div className="w-full text-start">
  <label htmlFor="password" className="block mb-1">Password</label>
  <input
    id="password"
    type="password"
    className="input w-full text-base-content"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
</div>
      <div className="card-actions justify-end">
        <button className="btn btn-primary" onClick={handleLogin}>Login</button>
      </div>
    </div>
  </div>
</div>
    )
}

export default Login;