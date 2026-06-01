import { useState, useEffect, useMemo } from "react";
import { Search, Sparkles } from "lucide-react";
import JobCard from "../components/JobCard";
import { getPublicJobs } from "../api";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await getPublicJobs();
      if (res.success) {
        setJobs(res.data || []);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const locations = useMemo(() => {
    const locs = [...new Set(jobs.map((j) => j.location).filter(Boolean))];
    return locs.sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        !search ||
        job.title?.toLowerCase().includes(search.toLowerCase()) ||
        job.companyName?.toLowerCase().includes(search.toLowerCase()) ||
        job.description?.toLowerCase().includes(search.toLowerCase());
      const matchesLocation =
        !locationFilter || job.location === locationFilter;
      return matchesSearch && matchesLocation;
    });
  }, [jobs, search, locationFilter]);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            We're hiring across multiple roles
          </div>
          <h1>
            Build Your Future <br />
            with <span className="highlight">HRVico</span>
          </h1>
          <p>
            Join a team that's redefining human resource management. We're
            looking for passionate people who want to make a real impact.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="number">{jobs.length}+</div>
              <div className="label">Open Positions</div>
            </div>
            <div className="hero-stat">
              <div className="number">50+</div>
              <div className="label">Team Members</div>
            </div>
            <div className="hero-stat">
              <div className="number">10+</div>
              <div className="label">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by job title, keyword, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <button className="btn-search">
            <Search
              size={16}
              style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }}
            />
            Search Jobs
          </button>
        </div>
      </section>

      {/* Job Listings */}
      <section className="jobs-section" id="jobs">
        <div className="section-header">
          <h2>Open Positions</h2>
          <span className="count">
            {filteredJobs.length} position{filteredJobs.length !== 1 ? "s" : ""}{" "}
            found
          </span>
        </div>

        {loading ? (
          <div className="loading-section">
            <div className="spinner" />
            <p style={{ color: "#999" }}>Loading positions...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="empty-state">
            <div className="icon">
              <Search size={48} />
            </div>
            <h3>No positions found</h3>
            <p style={{ marginTop: 8 }}>
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="jobs-grid">
            {filteredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
