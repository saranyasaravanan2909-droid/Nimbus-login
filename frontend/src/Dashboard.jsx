import { useNavigate, Navigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  if (!token) return <Navigate to="/" />;

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="page">
      <div className="card dashboard">
        <div className="logo">☁️ Nimbus</div>
        <h2>Hello, {user.name} 👋</h2>
        <p className="subtitle">You are logged in as {user.email}</p>
        <p>This is a dummy dashboard page.</p>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}