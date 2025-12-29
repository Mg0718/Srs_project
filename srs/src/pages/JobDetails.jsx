import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Calendar, Users } from 'lucide-react';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(`http://localhost:3000/jobs/${id}`);
        if (response.ok) {
          const data = await response.json();
          setJob(data);
        } else {
          console.error('Failed to fetch job details');
          setError('Unable to load job details.');
        }
      } catch (error) {
        console.error('Error fetching job details:', error);
        setError('Unable to load job details.');
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold">Job Not Found</h2>
          <p className="text-muted-foreground">{error}</p>
          <Link to="/jobs" className="text-primary hover:underline">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Job Not Found</h2>
          <Link to="/jobs" className="text-primary hover:underline">
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const handleApply = () => {
    navigate(`/jobs/${id}/apply`);
  };

  const shiftValue = job.shift || job.shiftTimings || 'N/A';
  const closeDate = job.closeDate ? new Date(job.closeDate).toLocaleDateString() : 'TBD';
  const responsibilities = job.responsibilities || [];
  const eligibilityList = job.eligibility || (job.eligibilityCriteria ? [job.eligibilityCriteria] : []);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="border rounded-lg p-6 bg-card mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <p className="text-lg text-muted-foreground">{job.department}</p>
            </div>
            <button
              onClick={handleApply}
              className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition"
            >
              Apply Now
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <InfoItem icon={<MapPin />} label="Location" value={job.location} />
            <InfoItem icon={<Clock />} label="Shift" value={shiftValue} />
            <InfoItem icon={<Calendar />} label="Closing Date" value={closeDate} />
            <InfoItem icon={<Users />} label="Applicants" value={job.applicants} />
          </div>
        </div>

        {/* Job Details */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Section title="Job Description">
              <p className="text-muted-foreground">{job.description}</p>
            </Section>

            <Section title="Key Responsibilities">
              <ul className="space-y-2">
                {responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Eligibility Criteria">
              <ul className="space-y-2">
                {eligibilityList.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <div>
            <div className="border rounded-lg p-6 bg-card sticky top-4">
              <h3 className="text-lg font-semibold mb-4">Application Details</h3>
              <div className="space-y-3 text-sm">
                <DetailRow label="Posted" value={new Date(job.postedDate).toLocaleDateString()} />
                <DetailRow label="Closing" value={new Date(job.closeDate).toLocaleDateString()} />
                <DetailRow label="Status" value={job.status} />
                <DetailRow label="Total Applications" value={job.applicants} />
              </div>
              <button
                onClick={handleApply}
                className="w-full mt-6 bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition"
              >
                Apply for this Position
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-primary">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="border rounded-lg p-6 bg-card">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
