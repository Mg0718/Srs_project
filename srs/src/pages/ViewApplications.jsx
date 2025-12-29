import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ViewApplications = () => {
  const { id } = useParams();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);

  const fetchApplications = async () => {
    try {
      const applicationsResponse = await fetch(`http://localhost:3001/applications?jobId=${id}`);
      if (applicationsResponse.ok) {
        const applicationsData = await applicationsResponse.json();
        setApplications(applicationsData);
      } else {
        console.error('Failed to fetch applications');
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  useEffect(() => {
    const fetchJobAndApplications = async () => {
      try {
        const jobResponse = await fetch(`http://localhost:3001/jobs/${id}`);
        if (jobResponse.ok) {
          const jobData = await jobResponse.json();
          setJob(jobData);
        } else {
          console.error('Failed to fetch job details');
        }

        fetchApplications();
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchJobAndApplications();
  }, [id]);

  const handleStatusChange = async (applicationId, status) => {
    try {
      const response = await fetch(`http://localhost:3001/applications/${applicationId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchApplications(); // Refetch applications to update the list
      } else {
        alert('Failed to update application status.');
      }
    } catch (error) {
      console.error('Error updating application status:', error);
      alert('An error occurred while updating the application status.');
    }
  };

  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Applications for {job.title}</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Candidate Name</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Phone</th>
              <th className="py-2 px-4 border-b">Status</th>
              <th className="py-2 px-4 border-b">Resume</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td className="py-2 px-4 border-b">{app.candidateName}</td>
                <td className="py-2 px-4 border-b">{app.email}</td>
                <td className="py-2 px-4 border-b">{app.phone}</td>
                <td className="py-2 px-4 border-b">{app.status}</td>
                <td className="py-2 px-4 border-b">
                  <a href={app.resume} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                    View Resume
                  </a>
                </td>
                <td className="py-2 px-4 border-b">
                  {app.status === 'Pending' && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleStatusChange(app.id, 'Accepted')}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusChange(app.id, 'Rejected')}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
