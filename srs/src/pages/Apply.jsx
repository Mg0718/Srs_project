import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const Apply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [applicantDetails, setApplicantDetails] = useState({
    name: '',
    email: '',
    phone: '',
    resume: '',
  });

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(`http://localhost:3000/jobs/${id}`);
        if (response.ok) {
          const data = await response.json();
          setJob(data);
        } else {
          console.error('Failed to fetch job details');
        }
      } catch (error) {
        console.error('Error fetching job details:', error);
      }
    };
    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setApplicantDetails({ ...applicantDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!job) {
      alert('Job details not loaded yet. Please try again.');
      return;
    }

    const applicationData = {
      jobId: id,
      jobTitle: job.title,
      department: job.department,
      candidateName: applicantDetails.name,
      email: applicantDetails.email,
      phone: applicantDetails.phone,
      resume: applicantDetails.resume,
      appliedDate: new Date().toISOString().slice(0, 10),
      status: 'Pending',
    };

    try {
      const response = await fetch('http://localhost:3000/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(applicationData),
      });

      if (response.ok) {
        alert('Application submitted successfully!');
        navigate('/status');
      } else {
        alert('Failed to submit application.');
      }
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('An error occurred while submitting the application.');
    }
  };

  if (!job) {
    return <div>Loading job details...</div>;
  }

  return (
    <div className="container mx-auto p-4 text-white">
      <h1 className="text-2xl font-bold mb-4">Apply for {job.title}</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-white font-bold mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={applicantDetails.name}
            onChange={handleChange}
            className="shadow appearance-none border border-white/30 bg-transparent rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-white/40"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-white font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={applicantDetails.email}
            onChange={handleChange}
            className="shadow appearance-none border border-white/30 bg-transparent rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-white/40"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="phone" className="block text-white font-bold mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={applicantDetails.phone}
            onChange={handleChange}
            className="shadow appearance-none border border-white/30 bg-transparent rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-white/40"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="resume" className="block text-white font-bold mb-2">
            Resume/CV (URL)
          </label>
          <input
            type="url"
            id="resume"
            name="resume"
            value={applicantDetails.resume}
            onChange={handleChange}
            className="shadow appearance-none border border-white/30 bg-transparent rounded w-full py-2 px-3 text-white leading-tight focus:outline-none focus:ring-2 focus:ring-white/40"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default Apply;
