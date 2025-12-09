import React, { useEffect, useState } from "react";

function fakeFetchJobs() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "Travel Guide",
          location: "Helsinki",
          description: "Lead small groups on city and nature tours."
        },
        {
          id: 2,
          title: "Content Creator",
          location: "Remote",
          description: "Write blog posts and manage social media."
        },
        {
          id: 3,
          title: "Customer Support",
          location: "Office",
          description: "Help customers plan their trips and answer questions."
        }
      ]);
    }, 400);
  });
}

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fakeFetchJobs().then((data) => setJobs(data));
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section>
      <h2>Job Opportunities</h2>
      <p>
        Join our team and help people explore the world. Here are some example
        job positions.
      </p>

      <label className="label">
        Filter by job title:
        <input
          className="input"
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="e.g. guide"
        />
      </label>

      <div className="grid">
        {filteredJobs.map((job) => (
          <div className="card" key={job.id}>
            <h3>
              {job.title} – {job.location}
            </h3>
            <p>{job.description}</p>
          </div>
        ))}
        {filteredJobs.length === 0 && <p>No jobs match that title.</p>}
      </div>
    </section>
  );
}

export default Jobs;
