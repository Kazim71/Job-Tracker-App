import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }

    api
      .get("/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error(err.response?.data || err.message);
        setError("Session expired or invalid token.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      });
  }, []);

  if (error) return <div className="mt-10 text-center">{error}</div>;
  if (!user) return <div className="mt-10 text-center">Loading profile...</div>;

  return (
    <div className="p-8">
      <h1 className="mb-4 text-2xl font-bold">Welcome, {user.first_name}</h1>
      <p className="mb-4">Email: {user.email}</p>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        className="px-4 py-2 text-white bg-red-500 rounded"
      >
        Logout
      </button>
    </div>
  );
}
