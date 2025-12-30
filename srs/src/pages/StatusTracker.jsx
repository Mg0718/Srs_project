import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Check, Clock, Calendar, Building } from 'lucide-react';

export default function StatusTracker() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFeedbackId, setActiveFeedbackId] = useState(null);
  const [feedbackInputs, setFeedbackInputs] = useState({});

  useEffect(() => {
    if (user) {
      const fetchApplications = async () => {
        try {
          const response = await fetch(`http://localhost:3000/applications?email=${user.email}`);
          if (response.ok) {
            const data = await response.json();
            setApplications(data);
          } else {
            console.error('Failed to fetch applications');
          }
        } catch (error) {
          console.error('Error fetching applications:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchApplications();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-center p-8">
        Loading applications...
      </div>
    );
  }

  const exportToPDF = () => {
    const htmlRows = applications
      .map(
        (app) => `
        <tr>
          <td>${app.jobTitle || ''}</td>
          <td>${app.department || ''}</td>
          <td>${new Date(app.appliedDate).toLocaleDateString()}</td>
          <td>${app.status || ''}</td>
        </tr>`
      )
      .join('');

    const printContent = `
      <html>
        <head>
          <title>My Applications</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; }
            h1 { margin-bottom: 16px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f4f4f4; }
          </style>
        </head>
        <body>
          <h1>My Applications</h1>
          <table>
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${htmlRows}</tbody>
          </table>
        </body>
      </html>`;

    const printWindow = window.open('', '', 'width=900,height=650');
    if (!printWindow) return;
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const handleFeedbackChange = (id, field, value) => {
    setFeedbackInputs((prev) => ({
      ...prev,
      [id]: {
        rating: prev[id]?.rating || 0,
        comments: prev[id]?.comments || '',
        [field]: value,
      },
    }));
  };

  const submitFeedback = async (application) => {
    const payload = feedbackInputs[application.id] || { rating: 0, comments: '' };
    try {
      await fetch(`http://localhost:3000/applications/${application.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback: payload }),
      });
      setApplications((prev) =>
        prev.map((app) => (app.id === application.id ? { ...app, feedback: payload } : app))
      );
      setActiveFeedbackId(null);
      alert('Feedback saved');
    } catch (err) {
      console.error('Failed to save feedback', err);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold">My Applications</h1>
          <button
            onClick={exportToPDF}
            className="px-4 py-2 rounded-md border border-border text-sm font-medium hover:bg-accent/10"
          >
            Export as PDF
          </button>
        </div>

        {applications.length === 0 ? (
          <div className="text-center text-muted-foreground">
            You have not submitted any applications yet.
          </div>
        ) : (
          <div className="space-y-6">
            {applications.map((app) => (
              <ApplicationCard
                key={app.id}
                application={app}
                isFeedbackOpen={activeFeedbackId === app.id}
                onToggleFeedback={() =>
                  setActiveFeedbackId((prev) => (prev === app.id ? null : app.id))
                }
                feedbackValue={feedbackInputs[app.id] || { rating: 0, comments: '' }}
                onFeedbackChange={handleFeedbackChange}
                onFeedbackSubmit={submitFeedback}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ApplicationCard({ application, isFeedbackOpen, onToggleFeedback, feedbackValue, onFeedbackChange, onFeedbackSubmit }) {
  const statusConfig = {
    Pending: { color: 'bg-yellow-500', icon: <Clock className="h-4 w-4" /> },
    Accepted: { color: 'bg-green-500', icon: <Check className="h-4 w-4" /> },
    Rejected: { color: 'bg-red-500', icon: <Check className="h-4 w-4" /> },
    'Under Review': { color: 'bg-blue-500', icon: <Clock className="h-4 w-4" /> },
    Shortlisted: { color: 'bg-purple-500', icon: <Check className="h-4 w-4" /> },
    'Interview Scheduled': { color: 'bg-indigo-500', icon: <Calendar className="h-4 w-4" /> },
  };

  const currentStatus = statusConfig[application.status] || statusConfig.Pending;

  return (
    <div className="border rounded-lg p-6 bg-card shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-semibold">{application.jobTitle}</h2>
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            <Building className="h-4 w-4" />
            {application.department}
          </p>
        </div>
        <div className={`flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full text-white ${currentStatus.color}`}>
          {currentStatus.icon}
          <span>{application.status}</span>
        </div>
      </div>
      <div className="text-sm text-muted-foreground flex items-center gap-2">
        <Calendar className="h-4 w-4" />
        Applied on {new Date(application.appliedDate).toLocaleDateString()}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={onToggleFeedback}
          className="px-4 py-2 border rounded-md text-sm hover:bg-accent/10 transition"
        >
          {isFeedbackOpen ? 'Close Feedback' : 'Add Feedback'}
        </button>
      </div>

      {isFeedbackOpen && (
        <div className="mt-4 border-t pt-4 space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Rating (0-5)</label>
            <input
              type="number"
              min="0"
              max="5"
              value={feedbackValue.rating || 0}
              onChange={(e) => onFeedbackChange(application.id, 'rating', Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-md border bg-background"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Comments</label>
            <textarea
              rows={3}
              value={feedbackValue.comments || ''}
              onChange={(e) => onFeedbackChange(application.id, 'comments', e.target.value)}
              className="w-full px-3 py-2 rounded-md border bg-background"
              placeholder="Add interview feedback"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onFeedbackSubmit(application)}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition"
            >
              Save Feedback
            </button>
            <button
              onClick={onToggleFeedback}
              className="px-4 py-2 border rounded-md text-sm hover:bg-accent/10 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
