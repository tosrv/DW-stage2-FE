import React, { useState } from "react";
import { Label } from "../components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (user === "admin" && password === "admin123") {
      login("token123");
      navigate("/products");
    } else {
      setErrorMsg("user or password are invalid");
    }
  };

  return (
    <div className="flex justify-center items-center h-150">
      <form onSubmit={handleLogin} className="w-sm space-y-5 p-5 rounded-2xl dark:bg-gray-900 shadow-md">
        <h1 className="text-4xl font-bold">Login </h1>
        <div className="">
          <Label htmlFor="username" className="mb-3">Username</Label>
          <Input
            id="username"
            type="text"
            placeholder="username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            required
          />
        </div>
        <div className="">
          <Label htmlFor="password" className="mb-3">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {errorMsg && <p>{errorMsg}</p>}

        <Button type="submit" className="w-full">Login</Button>
      </form>
    </div>
  );
}
