import React, { useEffect, useState, useRef, useMemo } from "react";
import Layout from "../../common/Layout";
import { Link, useNavigate } from "react-router-dom";
import Slidebar from "../../common/Slidebar";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { adminToken, apiUrl } from "../../common/http";
import JoditEditor from "jodit-react";

const Create = ({ placeholder }) => {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [disable, setDisable] = useState(false)
  const [categories, setCategories] = useState([])
  const [gallery, setGallery] = useState([])
  const [galleryImages, setGalleryImages] = useState([])
  const [brands, setBrands] = useState([])
  const navigate = useNavigate();

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "",
    }),
    [placeholder]
  );

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const saveProduct = async (data) => {
    const formData = { ...data, description: content };

    setDisable(true);

    const res = await fetch(`${apiUrl}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
      body: JSON.stringify(formData),
    });

    const result = await res.json();
    setDisable(false);

    if (result.status === 200) {
      toast.success(result.message);
      navigate("/admin/products");
    } else {
      const formErrors = result.errors;
      Object.keys(formErrors).forEach((field) => {
        setError(field, { message: formErrors[field][0] });
      });
    }
  };

  const fetchCategories = async () => {
    const res = await fetch(`${apiUrl}/categories`, {
      headers: {
        Authorization: `Bearer ${adminToken()}`,
      },
    });
    const result = await res.json();
    setCategories(result.data);
  };

  const fetchBrands = async () => {
    const res = await fetch(`${apiUrl}/brands`, {
      headers: {
        Authorization: `Bearer ${adminToken()}`,
      },
    });
    const result = await res.json();
    setBrands(result.data);
  };

  const handleFile = async (e) => {
    const formData = new FormData();
    const file = e.target.files[0];
    formData.append("image", file);
    setDisable(true)

    const res = await fetch(`${apiUrl}/temp-images`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${adminToken()}`,
      },
      body: formData,
    });

    const result = await res.json();
    console.log(result);
    
   setDisable(false)
  };

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  return (
    <Layout>
      <div className="container">
        <div className="row">
          <div className="d-flex justify-content-between mt-5 pb-3">
            <h4 className="h4 pb-0 mb-0">Products / Create</h4>
            <Link to="/admin/products" className="btn btn-primary">
              Back
            </Link>
          </div>

          <div className="col-md-3">
            <Slidebar />
          </div>

          <div className="col-md-9">
            <form onSubmit={handleSubmit(saveProduct)}>
              <div className="card shadow">
                <div className="card-body p-4">
                  {/* Title */}
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      {...register("title", { required: "The title field is required" })}
                      type="text"
                      className={`form-control ${errors.title ? "is-invalid" : ""}`}
                      placeholder="Product Title"
                    />
                    {errors.title && (
                      <p className="invalid-feedback">{errors.title.message}</p>
                    )}
                  </div>

                  {/* Category & Brand */}
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Category</label>
                        <select
                          {...register("category", { required: "Select a category" })}
                          className={`form-control ${errors.category ? "is-invalid" : ""}`}
                        >
                          <option value="">Select a Category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <p className="invalid-feedback">{errors.category.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Brand</label>
                        <select {...register("brand")} className="form-control">
                          <option value="">Select a Brand</option>
                          {brands.map((brand) => (
                            <option key={brand.id} value={brand.id}>
                              {brand.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Short Description */}
                  <div className="mb-3">
                    <label className="form-label">Short Description</label>
                    <textarea
                      {...register("short_description")}
                      className="form-control"
                      rows={3}
                      placeholder="Short description"
                    ></textarea>
                  </div>

                  {/* Description */}
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <JoditEditor
                      ref={editor}
                      value={content}
                      config={config}
                      onBlur={(newContent) => setContent(newContent)}
                    />
                  </div>

                  {/* Pricing */}
                  <h3 className="py-3 border-bottom mb-3">Pricing:</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <input {...register("price")} className="form-control mb-3" placeholder="Price" />
                    </div>
                    <div className="col-md-6">
                      <input {...register("compare_price")} className="form-control mb-3" placeholder="Discounted Price" />
                    </div>
                  </div>

                  {/* Inventory */}
                  <h3 className="py-3 border-bottom mb-3">Inventory:</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <input {...register("sku")} className="form-control mb-3" placeholder="SKU" />
                    </div>
                    <div className="col-md-6">
                      <input {...register("barcode")} className="form-control mb-3" placeholder="Barcode" />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <input {...register("qty")} className="form-control mb-3" placeholder="Quantity" />
                    </div>
                    <div className="col-md-6">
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

                  {/* Gallery */}
                  <h3 className="py-3 border-bottom mb-3">Gallery:</h3>
                  <input onChange={handleFile} type="file" className="form-control" />

                </div>
              </div>

              <button disabled={disable} className="btn btn-primary mt-3 mb-5">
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
