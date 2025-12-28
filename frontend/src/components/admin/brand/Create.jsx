import React, { useState } from "react";
import Layout from "../../common/Layout";
import Slidebar from "../../common/Slidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { adminToken, apiUrl } from "../../common/http";

const Create = () => {
  const [disable, setDisable] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const saveBrand = async (data) => {
    setDisable(true);
    console.log(data);

    try {
      const res = await fetch(`${apiUrl}/brands`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      setDisable(false);

      if (result.status === 200) {
        toast.success(result.message);
        navigate("/admin/brands");
      } else {
        console.log("Something went wrong");
      }
    } catch (err) {
      setDisable(false);
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="container">
        <div className="row">
          {/* Header */}
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Brands / Create</h4>
            <Link to="/admin/brands" className="btn btn-primary">
              Back
            </Link>
          </div>

          {/* Sidebar */}
          <div className="col-md-3">
            <Slidebar />
          </div>

          {/* Form */}
          <div className="col-md-9">
            <form onSubmit={handleSubmit(saveBrand)}>
              <div className="card shadow">
                <div className="card-body p-4">
                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      {...register("name", {
                        required: "The name field is required",
                      })}
                      type="text"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      placeholder="Name"
                    />
                    {errors.name && (
                      <p className="invalid-feedback">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Status */}
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      {...register("status", {
                        required: "Please select a Status.",
                      })}
                      className={`form-control ${errors.status ? "is-invalid" : ""}`}
                    >
                      <option value="">Select a Status</option>
                      <option value="1">Active</option>
                      <option value="0">Block</option>
                    </select>
                    {errors.status && (
                      <p className="invalid-feedback">{errors.status.message}</p>
                    )}
                  </div>
                </div>
              </div>

              <button
                disabled={disable}
                className="btn btn-primary mt-3"
                type="submit"
              >
                Create
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Create;
