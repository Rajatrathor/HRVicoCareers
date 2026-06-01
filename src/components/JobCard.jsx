import { useNavigate } from "react-router-dom";
import { MapPin, Clock, Users, Briefcase } from "lucide-react";

export default function JobCard({ job }) {
  const navigate = useNavigate();

  return (
    <div className="job-card" onClick={() => navigate(`/job/${job._id}`)}>
      <div className="job-card-header">
        <div className="job-card-logo">
          {job.companyLogo ? (
            <img src={job.companyLogo} alt={job.companyName} />
          ) : (
            <Briefcase size={22} className="fallback-icon" />
          )}
        </div>
        <div className="job-card-info">
          <h3>{job.title}</h3>
          <p className="company">{job.companyName}</p>
        </div>
      </div>

      <div className="job-card-meta">
        {job.location && (
          <span className="tag">
            <MapPin size={13} /> {job.location}
          </span>
        )}
        {job.experienceYears > 0 && (
          <span className="tag">
            <Clock size={13} /> {job.experienceYears}+ yrs
          </span>
        )}
        {job.openings > 0 && (
          <span className="tag">
            <Users size={13} /> {job.openings} openings
          </span>
        )}
      </div>

      {job.description && (
        <p
          style={{
            fontSize: "0.85rem",
            color: "#888",
            marginBottom: 16,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {job.description.replace(/<[^>]*>/g, "").substring(0, 120)}...
        </p>
      )}

      <div className="job-card-footer">
        <span className="job-card-salary">
          {job.salary ? `${job.salary.toLocaleString("en-IN")} / yr` : "Competitive"}
        </span>
        <span className="job-card-date">{job.createdAt}</span>
      </div>
    </div>
  );
}
