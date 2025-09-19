import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { jwtVerify, JWTPayload } from "jose";

const SECRET = new TextEncoder().encode("hivetech");

export default function RequireAuth() {
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setAuthorized(false);
        return;
      }

      try {
        const { payload }: { payload: JWTPayload } = await jwtVerify(
          token,
          SECRET
        );
        setAuthorized(true);
      } catch (err) {
        console.error("JWT verification failed:", err);
        localStorage.removeItem("token");
        setAuthorized(false);
      }
    };

    checkToken();
  }, []);

  if (authorized === null) {
    return (
      <p style={{ textAlign: "center", marginTop: 50 }}>
        Checking authentication…
      </p>
    );
  }

  if (!authorized) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
