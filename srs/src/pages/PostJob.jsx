import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PostJob = () => {
  const [jobDetails, setJobDetails] = useState({
    title: '',
    description: '',
    department: '',
    location: '',
    shiftTimings: '',
    tenure: '',
    eligibilityCriteria: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJobDetails({ ...jobDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...jobDetails,
          status: 'Published',
          applicants: 0,
          postedDate: new Date().toISOString().slice(0, 10),
        }),
      });
      if (response.ok) {
        alert('Job posted successfully!');
        navigate('/jobs');
      } else {
        const errorData = await response.json();
        console.error('Failed to post job:', response.status, errorData);
        alert(`Failed to post job. Status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error posting job:', error);
      alert('An error occurred while posting the job.');
    }
  };

  return (
    <div className="container mx-auto p-4 text-white">
      <h1 className="text-2xl font-bold mb-4">Post a New Job</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-white font-bold mb-2">
            Job Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={jobDetails.title}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block text-white font-bold mb-2">
            Job Description
          </label>
          <textarea
            id="description"
            name="description"
            value={jobDetails.description}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="department" className="block text-white font-bold mb-2">
            Department
          </label>
          <input
            type="text"
            id="department"
            name="department"
            value={jobDetails.department}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="location" className="block text-white font-bold mb-2">
            Location
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={jobDetails.location}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="shiftTimings" className="block text-white font-bold mb-2">
            Shift Timings
          </label>
          <input
            type="text"
            id="shiftTimings"
            name="shiftTimings"
            value={jobDetails.shiftTimings}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="tenure" className="block text-white font-bold mb-2">
            Tenure
          </label>
          <input
            type="text"
            id="tenure"
            name="tenure"
            value={jobDetails.tenure}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="eligibilityCriteria" className="block text-white font-bold mb-2">
            Eligibility Criteria
          </label>
          <textarea
            id="eligibilityCriteria"
            name="eligibilityCriteria"
            value={jobDetails.eligibilityCriteria}
            onChange={handleChange}
            className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Post Job
        </button>
      </form>
    </div>
  );
};

export default PostJob;
