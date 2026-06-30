"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/register?name=${name}&email=${email}&password=${password}`,
        {
          method: "POST",
        },
      );

      const result = await response.json();

      alert(result.message);

      if (result.message === "User registered successfully") {
        router.push("/login");
      }
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Register</h1>

      <form onSubmit={handleRegister} className="flex flex-col gap-4 max-w-md">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2"
        />

        <button type="submit" className="bg-green-600 text-white p-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
}
