import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, MapPin, Clock, Plus, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('http://localhost:3000/jobs');
        if (response.ok) {
          const data = await response.json();
          setJobs(data);
        } else {
          console.error('Failed to fetch jobs');
        }
      } catch (error) {
        console.error('Error fetching jobs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-center p-8">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Job Postings</h1>
          {user && user.role === 'admin' && (
            <Link
              to="/post-job"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition"
            >
              <Plus className="h-4 w-4" />
              Create Posting
            </Link>
          )}
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by title, department, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-10 pr-4 rounded-md border bg-background focus:outline-none focus:ring-2"
          />
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} user={user} />
          ))}
          {filteredJobs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No jobs found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function JobCard({ job, user }) {
  const statusColor = job.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
  const navigate = useNavigate();

  const handleViewApplications = (e) => {
    e.stopPropagation();
    navigate(`/jobs/${job.id}/applications`);
  };

  return (
    <Link to={`/jobs/${job.id}`}>
      <div className="border rounded-lg p-6 bg-card hover:shadow-lg transition">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
            <p className="text-muted-foreground text-sm">{job.department}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor}`}>
            {job.status}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {job.location}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {job.shift}
          </div>
          <div className="flex items-center gap-1">
            <Briefcase className="h-4 w-4" />
            {job.applicants} applicants
          </div>
        </div>

        <div className="mt-4 pt-4 border-t flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            Posted on {new Date(job.postedDate).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
          {user && (user.role === 'admin' || user.role === 'recruiter') && (
            <button
              onClick={handleViewApplications}
              className="bg-blue-500 text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-600 transition"
            >
              View Applications
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
