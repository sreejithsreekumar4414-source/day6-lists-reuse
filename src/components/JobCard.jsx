// JobCard Component
// Day 6 Practice - Displays single job

function JobCard({ job }) {
  const handleApply = () => {
    alert(`Applying for ${job.title} at ${job.company}`);
  };

  return (
    <div className="job-card">
      <h3 className="job-title">{job.title}</h3>
      <p className="company-name">{job.company}</p>
      
      <div className="job-details">
        <div className="detail-item">
          <span className="label">📍 Location:</span>
          <span>{job.location}</span>
        </div>
        <div className="detail-item">
          <span className="label">💼 Experience:</span>
          <span>{job.experience}</span>
        </div>
        <div className="detail-item">
          <span className="label">💰 Salary:</span>
          <span>{job.salary}</span>
        </div>
      </div>

      <button className="apply-btn" onClick={handleApply}>
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
