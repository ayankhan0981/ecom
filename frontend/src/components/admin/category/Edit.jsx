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

  // Fetch category to prefill the form
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`${apiUrl}/categories/${params.id}`, {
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
          console.log("Failed to fetch category");
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchCategory();
  }, [params.id, reset]);

  // Update category
  const saveCategory = async (data) => {
    setDisable(true);
    try {
      const res = await fetch(`${apiUrl}/categories/${params.id}`, {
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
        navigate("/admin/categories");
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
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Categories / Edit</h4>
            <Link to="/admin/categories" className="btn btn-primary">
              Back
            </Link>
          </div>

          <div className="col-md-3">
            <Slidebar />
          </div>

          <div className="col-md-9">
            <form onSubmit={handleSubmit(saveCategory)}>
              <div className="card shadow">
                <div className="card-body p-4">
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
