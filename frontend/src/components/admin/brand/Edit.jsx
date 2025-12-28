import React, { useState, useEffect } from "react";
import Layout from "../../common/Layout";
import Slidebar from "../../common/Slidebar";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, adminToken } from "../../common/http";

const Edit = () => {
  const [disable, setDisable] = useState(false);
  const navigate = useNavigate();
  const params = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Fetch brand to prefill the form
  useEffect(() => {
    const fetchBrand = async () => {
      try {
        const res = await fetch(`${apiUrl}/brands/${params.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${adminToken()}`,
          },
        });

        const result = await res.json();
        if (result.status === 200) {
          // Prefill form fields
          reset({
            name: result.data.name,
            status: result.data.status,
          });
        } else {
          console.log("Failed to fetch brand");
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchBrand();
  }, [params.id, reset]);

  // Update brand
  const saveBrand = async (data) => {
    setDisable(true);
    try {
      const res = await fetch(`${apiUrl}/brands/${params.id}`, {
        method: "PUT", // Use PUT for updating
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${adminToken()}`,
        },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (result.status === 200) {
        toast.success(result.message);
        navigate("/admin/brands");
      } else {
        console.log("Something went wrong");
      }
    } catch (err) {
      console.log(err);
    } finally {
      setDisable(false);
    }
  };

  return (
    <Layout>
      <div className="container">
        <div className="row">
          {/* Header */}
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Brands / Edit</h4>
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
                      {...register("name", { required: "The name field is required" })}
                      type="text"
                      className={`form-control ${errors.name ? "is-invalid" : ""}`}
                      placeholder="Name"
                    />
                    {errors.name && <p className="invalid-feedback">{errors.name.message}</p>}
                  </div>

                  {/* Status */}
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      {...register("status", { required: "Please select a Status." })}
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

              <button disabled={disable} className="btn btn-primary mt-3" type="submit">
                Update
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Edit;
