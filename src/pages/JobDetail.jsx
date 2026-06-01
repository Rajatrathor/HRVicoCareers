import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  DollarSign,
  Clock,
  Users,
  Building2,
  Calendar,
  Briefcase,
} from "lucide-react";
import ApplyModal from "../components/ApplyModal";
import { getPublicJobs } from "../api";

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApply, setShowApply] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const res = await getPublicJobs();
      if (res.success) {
        const found = res.data?.find((j) => j._id === id);
        if (found) {
          setJob(found);
        } else {
          navigate("/");
        }
      }
    } catch {
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-section" style={{ paddingTop: 160 }}>
        <div className="spinner" />
        <p style={{ color: "#999" }}>Loading job details...</p>
      </div>
    );
  }

  if (!job) return null;

  const infoItems = [
    { icon: MapPin, label: "Location", value: job.location || "Remote" },
    {
      icon: DollarSign,
      label: "Salary",
      value: job.salary
        ? `${job.salary.toLocaleString("en-IN")} / year`
        : "Competitive",
    },
    {
      icon: Clock,
      label: "Experience",
      value: job.experienceYears
        ? `${job.experienceYears}+ years`
        : "Fresher friendly",
    },
    {
      icon: Users,
      label: "Openings",
      value: job.openings ? `${job.openings} positions` : "Multiple",
    },
    { icon: Building2, label: "Company", value: job.companyName || "HRVico" },
    { icon: Calendar, label: "Posted", value: job.createdAt || "-" },
  ];

  return (
    <div className="job-detail-page">
      <div className="job-detail-back" onClick={() => navigate("/")}>
        <ArrowLeft size={18} /> Back to all positions
      </div>

      <div className="job-detail-grid">
        {/* Main Content */}
        <div className="job-detail-main">
          <div className="job-detail-header">
            <div className="job-detail-logo">
              {job.companyLogo ? (
                <img src={job.companyLogo} alt={job.companyName} />
              ) : (
                <Briefcase size={28} style={{ color: "#7c3aed" }} />
              )}
            </div>
            <div className="job-detail-title">
              <h1>{job.title}</h1>
              <p className="company-name">
                {job.companyName} &bull; {job.location}
              </p>
            </div>
          </div>

          <div className="job-detail-tags">
            {job.location && (
              <span className="tag">
                <MapPin size={14} /> {job.location}
              </span>
            )}
            {job.experienceYears > 0 && (
              <span className="tag">
                <Clock size={14} /> {job.experienceYears}+ years
              </span>
            )}
            {job.openings > 0 && (
              <span className="tag">
                <Users size={14} /> {job.openings} openings
              </span>
            )}
            <span className="tag">
              <DollarSign size={14} />{" "}
              {job.salary
                ? `${job.salary.toLocaleString("en-IN")} / yr`
                : "Competitive"}
            </span>
          </div>

          <div className="job-detail-desc">
            <h2>Job Description</h2>
            {job.description ? (
              <div dangerouslySetInnerHTML={{ __html: job.description }} />
            ) : (
              <p>
                We are looking for a talented {job.title} to join our growing
                team at {job.companyName}. This is an exciting opportunity to
                work on cutting-edge projects and make a real impact.
              </p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="job-detail-sidebar">
          <div className="apply-card">
            <h3>Interested in this role?</h3>
            <p>Apply now and our team will review your application.</p>
            <button className="btn-apply" onClick={() => setShowApply(true)}>
              Apply Now
            </button>
          </div>

          <div className="info-card">
            <h3>Job Overview</h3>
            {infoItems.map((item) => (
              <div className="info-item" key={item.label}>
                <div className="icon">
                  <item.icon size={18} />
                </div>
                <div className="text">
                  <div className="label">{item.label}</div>
                  <div className="value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showApply && (
        <ApplyModal job={job} onClose={() => setShowApply(false)} />
      )}
    </div>
  );
}
