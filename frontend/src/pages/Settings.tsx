import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type JwtPayload = { user: string; exp: number };

export default function Settings() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/", { replace: true });
        return;
      }

      try {
        const payloadBase64 = token.split(".")[1];
        const payloadJson = atob(payloadBase64);
        const payload: JwtPayload = JSON.parse(payloadJson);

        if (payload.exp * 1000 < Date.now()) {
          localStorage.removeItem("token");
          navigate("/", { replace: true });
          return;
        }

        setAuthorized(true);
      } catch {
        localStorage.removeItem("token");
        navigate("/", { replace: true });
      }
    };

    checkToken();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  if (authorized === null) {
    return (
      <p style={{ textAlign: "center", marginTop: 50 }}>
        Checking authentication…
      </p>
    );
  }

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "24px auto",
        padding: 16,
        color: "#4F46E5",
      }}
    >
      <h2>Settings Page (Protected)</h2>
      <p>Welcome! You are authenticated. Token present in localStorage.</p>
      <button
        onClick={logout}
        style={{
          padding: "8px 12px",
          borderRadius: 4,
          border: "none",
          background: "#e74c3c",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
}
