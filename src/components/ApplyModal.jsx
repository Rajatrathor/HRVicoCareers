import { useState } from "react";
import { X, CheckCircle } from "lucide-react";
import { applyForJob } from "../api";

export default function ApplyModal({ job, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!resume) e.resume = "Resume is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("jobId", job._id);
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("phone", form.phone);
      formData.append("resume", resume);

      const res = await applyForJob(formData);
      if (res.success) {
        setSuccess(true);
      } else {
        setApiError(res.message || "Something went wrong");
      }
    } catch (err) {
      setApiError(
        err.response?.data?.message || "Failed to submit application"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {success ? (
          <div className="form-success">
            <div className="check">
              <CheckCircle size={32} />
            </div>
            <h3>Application Submitted!</h3>
            <p>
              Thank you for applying for <strong>{job.title}</strong>. We'll
              review your application and get back to you soon.
            </p>
            <button
              className="btn-apply"
              style={{ marginTop: 24, maxWidth: 200 }}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h2>Apply for {job.title}</h2>
              <button className="modal-close" onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            {apiError && (
              <div
                style={{
                  background: "#fef2f2",
                  color: "#dc2626",
                  padding: "10px 14px",
                  borderRadius: 8,
                  fontSize: "0.85rem",
                  marginBottom: 20,
                }}
              >
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>
                  Full Name <span>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    Email <span>*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                  {errors.email && (
                    <p className="form-error">{errors.email}</p>
                  )}
                </div>
                <div className="form-group">
                  <label>
                    Phone <span>*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                  />
                  {errors.phone && (
                    <p className="form-error">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>
                  Resume (PDF) <span>*</span>
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResume(e.target.files[0])}
                />
                {errors.resume && (
                  <p className="form-error">{errors.resume}</p>
                )}
              </div>

              <button
                type="submit"
                className="btn-apply"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
