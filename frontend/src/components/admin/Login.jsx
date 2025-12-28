// src/components/admin/Login.jsx
import React, { useContext } from "react";
import Layout from "../common/Layout";
import { useForm } from "react-hook-form";
import { apiUrl } from "../common/http";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { AdminAuthContext } from "../context/AdminAuth";

const Login = () => {
  const { login } = useContext(AdminAuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${apiUrl}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // try parse JSON if possible
      const result = await res.json().catch(() => null);

      if (!res.ok) {
        const message = (result && result.message) || `Login failed (${res.status})`;
        toast.error(message);
        return;
      }

      if (result && result.status === 200) {
        // expected result to include token and admin info
        const adminInfo = {
          token: result.token,
          id: result.id,
          name: result.name,
        };

        // update auth context (and localStorage inside context)
        login(adminInfo);

        toast.success("Logged in successfully");
        navigate("/admin/dashboard");
      } else {
        const msg = (result && result.message) || "Invalid credentials";
        toast.error(msg);
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Something went wrong. Check your network or server.");
    }
  };

  return (
    <Layout>
      <div className="container d-flex justify-content-center py-5">
        <form onSubmit={handleSubmit(onSubmit)} style={{ width: 360 }}>
          <div className="card shadow border-0 login">
            <div className="card-body p-4">
              <h3 className="mb-3">Admin Login</h3>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  {...register("email", {
                    required: "The email field is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  type="text"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  placeholder="Email"
                />
                {errors.email && <p className="invalid-feedback">{errors.email.message}</p>}
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  {...register("password", {
                    required: "The password field is required",
                    minLength: { value: 6, message: "Password must be at least 6 chars" },
                  })}
                  type="password"
                  className={`form-control ${errors.password ? "is-invalid" : ""}`}
                  placeholder="Password"
                />
                {errors.password && <p className="invalid-feedback">{errors.password.message}</p>}
              </div>

              <button type="submit" className="btn btn-secondary" disabled={isSubmitting}>
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default Login;
