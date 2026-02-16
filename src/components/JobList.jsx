// JobList Component
// Day 6 Practice - Renders list of jobs using map()

import JobCard from './JobCard';

function JobList({ jobs }) {
  return (
    <div className="job-list">
      <div className="list-header">
        <h2>Available Jobs</h2>
        <p className="job-count">{jobs.length} Jobs Found</p>
      </div>

      <div className="jobs-grid">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default JobList;
