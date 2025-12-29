import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, MapPin, Video, Users } from 'lucide-react';

export default function Interviews() {
  const { user } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let allInterviews = [];
        let filteredInterviews = [];

        // Fetch all interviews
        const res = await fetch('http://localhost:3000/interviews');
        allInterviews = await res.json();

        // If applicant, filter by their applications
        if (user && user.role === 'applicant') {
          const appRes = await fetch(`http://localhost:3000/applications?email=${user.email}`);
          const userApps = await appRes.json();
          const userAppIds = userApps.map((app) => app.id);
          filteredInterviews = allInterviews.filter((interview) => userAppIds.includes(interview.applicationId));
        } else {
          // Admin/recruiter see all interviews
          filteredInterviews = allInterviews;
        }

        setInterviews(filteredInterviews);
      } catch (err) {
        console.error('Failed to fetch interviews', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const upcomingInterviews = interviews.filter((i) => i.status === 'Scheduled');
  const completedInterviews = interviews.filter((i) => i.status === 'Completed');

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Interview Schedule</h1>

        {loading ? (
          <p className="text-muted-foreground">Loading interviews...</p>
        ) : (
          <>

          {/* Upcoming Interviews */}
          <Section title="Upcoming Interviews" count={upcomingInterviews.length}>
            <div className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <InterviewCard key={interview.id || `${interview.applicationId}-${interview.date}`} interview={interview} />
              ))}
              {upcomingInterviews.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No upcoming interviews</p>
              )}
            </div>
          </Section>

          {/* Completed Interviews */}
          <Section title="Completed Interviews" count={completedInterviews.length}>
            <div className="space-y-4">
              {completedInterviews.map((interview) => (
                <InterviewCard key={interview.id || `${interview.applicationId}-${interview.date}`} interview={interview} />
              ))}
              {completedInterviews.length === 0 && (
                <p className="text-center text-muted-foreground py-8">No completed interviews</p>
              )}
            </div>
          </Section>
          </>
        )}
      </div>
    </div>
  );
}

function Section({ title, count, children }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <span className="text-sm text-muted-foreground">({count})</span>
      </div>
      {children}
    </div>
  );
}

function InterviewCard({ interview }) {
  const isVirtual = interview.mode === 'Virtual';
  const { user } = useAuth();
  const [updateLoading, setUpdateLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const fetchFeedback = async () => {
    setFeedbackLoading(true);
    try {
      const res = await fetch(`http://localhost:3000/applications/${interview.applicationId}`);
      const app = await res.json();
      setFeedback(app.feedback || null);
      setShowFeedback(true);
    } catch (err) {
      console.error('Failed to fetch feedback', err);
    } finally {
      setFeedbackLoading(false);
    }
  };

  const updateInterviewStatus = async (newStatus) => {
    setUpdateLoading(true);
    try {
      // Update interview status
      await fetch(`http://localhost:3000/interviews/${interview.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      // Map interview status to application status
      const applicationStatusMap = {
        'Rejected': 'Rejected',
        'Selected': 'Selected',
        'Completed': 'Interview Completed',
      };

      // Update corresponding application status
      if (interview.applicationId && applicationStatusMap[newStatus]) {
        await fetch(`http://localhost:3000/applications/${interview.applicationId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: applicationStatusMap[newStatus] }),
        });
      }

      // Refresh page
      window.location.reload();
    } catch (err) {
      console.error('Failed to update interview', err);
      setUpdateLoading(false);
    }
  };

  return (
    <div className="border rounded-lg p-6 bg-card hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold mb-1">{interview.candidateName}</h3>
          <p className="text-sm text-muted-foreground">{interview.jobTitle}</p>
        </div>
        <StatusBadge status={interview.status} />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <InfoItem
          icon={<Calendar className="h-4 w-4" />}
          label="Date"
          value={new Date(interview.date).toLocaleDateString('en-IN', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        />
        <InfoItem icon={<Clock className="h-4 w-4" />} label="Time" value={interview.time} />
        <InfoItem
          icon={isVirtual ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
          label="Mode"
          value={interview.mode}
        />
        <InfoItem icon={<Users className="h-4 w-4" />} label="Panel" value={interview.panelMembers.join(', ')} />
      </div>

      <div className="pt-4 border-t">
        <p className="text-sm text-muted-foreground mb-1">Venue:</p>
        <p className="text-sm">{interview.venue}</p>
      </div>

      {interview.status === 'Scheduled' && (user?.role === 'admin' || user?.role === 'recruiter') && (
        <div className="mt-4 flex gap-2 flex-wrap">
          <button
            onClick={() => updateInterviewStatus('Completed')}
            disabled={updateLoading}
            className="px-4 py-2 bg-green-500 text-white rounded-md text-sm hover:bg-green-600 transition disabled:opacity-50"
          >
            Mark Completed
          </button>
          <button
            onClick={() => updateInterviewStatus('Rejected')}
            disabled={updateLoading}
            className="px-4 py-2 bg-red-500 text-white rounded-md text-sm hover:bg-red-600 transition disabled:opacity-50"
          >
            Reject
          </button>
          <button
            onClick={() => updateInterviewStatus('Selected')}
            disabled={updateLoading}
            className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600 transition disabled:opacity-50"
          >
            Select
          </button>
        </div>
      )}

      {interview.status === 'Completed' && (user?.role === 'admin' || user?.role === 'recruiter') && (
        <div className="mt-4 flex gap-2">
          <button 
            onClick={fetchFeedback}
            disabled={feedbackLoading}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:bg-primary/90 transition disabled:opacity-50"
          >
            {feedbackLoading ? 'Loading...' : 'View Feedback'}
          </button>
        </div>
      )}

      {showFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background border rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Interview Feedback</h3>
            {feedback ? (
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Rating</p>
                  <p className="text-sm font-medium">{feedback.rating || 0} / 5</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Comments</p>
                  <p className="text-sm">{feedback.comments || 'No comments provided'}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No feedback available for this interview.</p>
            )}
            <button
              onClick={() => setShowFeedback(false)}
              className="mt-4 w-full px-4 py-2 bg-accent rounded-md text-sm hover:bg-accent/80 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-2">
      <div className="text-primary mt-0.5">{icon}</div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    Scheduled: 'bg-blue-100 text-blue-800',
    Completed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-800'}`}>
      {status}
    </span>
  );
}
