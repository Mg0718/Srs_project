import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Calendar, FileText, TrendingUp, Clock, CheckCircle, AlertCircle, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  // Show different dashboard based on role
  if (user?.role === 'applicant') {
    return <ApplicantDashboard user={user} />;
  }

  // Admin and Recruiter dashboard
  return <RecruiterDashboard user={user} />;
}

// ==================== APPLICANT DASHBOARD ====================
function ApplicantDashboard({ user }) {
  const [userApplications, setUserApplications] = useState([]);
  const [userInterviews, setUserInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        const appRes = await fetch(`http://localhost:3001/applications?email=${user.email}`);
        const applications = await appRes.json();
        setUserApplications(applications);

        if (applications.length > 0) {
          const appIds = applications.map(app => app.id);
          const intRes = await fetch(`http://localhost:3001/interviews?${appIds.map(id => `applicationId=${id}`).join('&')}`);
          const interviews = await intRes.json();
          setUserInterviews(interviews);
        }
      } catch (error) {
        console.error("Failed to fetch applicant data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const stats = {
    applied: userApplications.length,
    shortlisted: userApplications.filter(a => a.status === 'Shortlisted').length,
    interviews: userInterviews.length,
    selected: userApplications.filter(a => a.status === 'Accepted').length,
  };

  const getStatusColor = (status) => {
    const colors = {
      'Under Review': 'bg-blue-500/20 text-blue-400',
      'Shortlisted': 'bg-green-500/20 text-green-400',
      'Interview Scheduled': 'bg-yellow-500/20 text-yellow-400',
      'Selected': 'bg-emerald-500/20 text-emerald-400',
      'Accepted': 'bg-emerald-500/20 text-emerald-400',
      'Rejected': 'bg-red-500/20 text-red-400',
      'Pending': 'bg-gray-500/20 text-gray-400',
    };
    return colors[status] || 'bg-gray-500/20 text-gray-400';
  };

  if (loading) {
    return <div className="min-h-screen bg-background text-center p-8">Loading your dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}! 👋</h1>
          <p className="text-muted-foreground">Track your job applications and interview progress</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Briefcase className="h-6 w-6" />}
            title="Applications"
            value={stats.applied}
            change="Total applied"
          />
          <StatCard
            icon={<CheckCircle className="h-6 w-6" />}
            title="Shortlisted"
            value={stats.shortlisted}
            change={`${stats.shortlisted} job(s)`}
          />
          <StatCard
            icon={<Calendar className="h-6 w-6" />}
            title="Interviews"
            value={stats.interviews}
            change={`${stats.interviews} scheduled`}
          />
          <StatCard
            icon={<TrendingUp className="h-6 w-6" />}
            title="Selected"
            value={stats.selected}
            change="Offers pending"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <QuickAction
            title="Browse Jobs"
            description="Explore available job postings"
            link="/jobs"
            icon={<Briefcase className="h-8 w-8" />}
          />
          <QuickAction
            title="Track Status"
            description="View your application timeline"
            link="/status"
            icon={<TrendingUp className="h-8 w-8" />}
          />
        </div>

        {/* My Applications */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">My Applications</h2>
            <Link to="/status" className="text-sm text-primary hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {userApplications.length > 0 ? (
              userApplications.slice(0, 4).map((app) => (
                <div key={app.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-background/50 transition">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{app.jobTitle}</p>
                    <p className="text-sm text-muted-foreground">{app.department}</p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                      {app.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{app.appliedDate}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>You haven't applied to any jobs yet</p>
                <Link to="/jobs" className="text-primary hover:underline mt-2 inline-block">
                  Browse Jobs →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Interviews */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Upcoming Interviews</h2>
            <Link to="/interviews" className="text-sm text-primary hover:underline">
              View All →
            </Link>
          </div>

          <div className="space-y-3">
            {userInterviews.length > 0 ? (
              userInterviews.slice(0, 3).map((interview) => (
                <div key={interview.id} className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-background/50 transition">
                  <Calendar className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{interview.jobTitle}</p>
                    <p className="text-sm text-muted-foreground">{interview.date} at {interview.time}</p>
                    <p className="text-xs text-muted-foreground mt-1">{interview.mode} · {interview.venue}</p>
                  </div>
                  <Link to="/interviews" className="flex-shrink-0">
                    <Eye className="h-5 w-5 text-primary hover:text-primary/80" />
                  </Link>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-10 w-10 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No upcoming interviews scheduled</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== RECRUITER DASHBOARD ====================
function RecruiterDashboard({ user }) {
  const [stats, setStats] = useState({
    activePostings: 0,
    totalApplications: 0,
    scheduledInterviews: 0,
    selectionsMade: 0,
  });
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, applicationsRes, interviewsRes] = await Promise.all([
          fetch('http://localhost:3001/jobs'),
          fetch('http://localhost:3001/applications'),
          fetch('http://localhost:3001/interviews'),
        ]);

        const jobs = await jobsRes.json();
        const applications = await applicationsRes.json();
        const interviews = await interviewsRes.json();

        setStats({
          activePostings: jobs.filter(j => j.status === 'Published').length,
          totalApplications: applications.length,
          scheduledInterviews: interviews.filter(i => i.status === 'Scheduled').length,
          selectionsMade: applications.filter(a => a.status === 'Accepted').length,
        });

        const recentApplications = applications.slice(-3).map(a => ({
          id: `app-${a.id}`,
          type: 'application',
          text: `New application for ${a.jobTitle} from ${a.candidateName}`,
          time: new Date(a.appliedDate).toLocaleDateString(),
        }));

        const recentInterviews = interviews.slice(-2).map(i => ({
          id: `int-${i.id}`,
          type: 'interview',
          text: `Interview scheduled for ${i.candidateName} for the ${i.jobTitle} role`,
          time: new Date(i.date).toLocaleDateString(),
        }));

        setActivities([...recentApplications, ...recentInterviews].sort((a, b) => new Date(b.time) - new Date(a.time)));
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-background text-center p-8">Loading dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Hiring Dashboard</h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' ? 'System-wide recruiting metrics' : `${user?.department} - Recruiting metrics`}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Briefcase className="h-6 w-6" />}
            title="Active Postings"
            value={stats.activePostings}
            change="Live job openings"
          />
          <StatCard
            icon={<Users className="h-6 w-6" />}
            title="Total Applications"
            value={stats.totalApplications}
            change="Across all postings"
          />
          <StatCard
            icon={<Calendar className="h-6 w-6" />}
            title="Scheduled Interviews"
            value={stats.scheduledInterviews}
            change="Upcoming"
          />

          <StatCard
            icon={<TrendingUp className="h-6 w-6" />}
            title="Selections Made"
            value={stats.selectionsMade}
            change="Offers extended"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <QuickAction
            title="Manage Job Postings"
            description="Create and manage job openings"
            link="/jobs"
            icon={<Briefcase className="h-8 w-8" />}
          />
          <QuickAction
            title="Review Applications"
            description="Shortlist and manage candidates"
            link="/applications"
            icon={<Users className="h-8 w-8" />}
          />
          <QuickAction
            title="Schedule Interviews"
            description="Manage interview slots and panels"
            link="/interviews"
            icon={<Calendar className="h-8 w-8" />}
          />
        </div>

        {/* Recent Activity */}
        <div className="border rounded-lg p-6 bg-card">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {activities.map((activity) => {
              const iconMap = {
                application: <Users className="h-5 w-5" />,
                interview: <Calendar className="h-5 w-5" />,
                feedback: <FileText className="h-5 w-5" />,
                selection: <TrendingUp className="h-5 w-5" />,
              };
              return (
                <ActivityItem
                  key={activity.id}
                  icon={iconMap[activity.type]}
                  text={activity.text}
                  time={activity.time}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== SHARED COMPONENTS ====================
function StatCard({ icon, title, value, change }) {
  return (
    <div className="border rounded-lg p-6 bg-card">
      <div className="flex items-center justify-between mb-2">
        <span className="text-muted-foreground">{title}</span>
        <div className="text-primary">{icon}</div>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-sm text-muted-foreground">{change}</div>
    </div>
  );
}

function QuickAction({ title, description, link, icon }) {
  return (
    <Link to={link} className="block">
      <div className="border rounded-lg p-6 bg-card hover:shadow-lg transition h-full">
        <div className="text-primary mb-3">{icon}</div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </Link>
  );
}

function ActivityItem({ icon, text, time }) {
  return (
    <div className="flex items-start gap-3 pb-4 border-b last:border-b-0 last:pb-0">
      <div className="text-primary mt-1">{icon}</div>
      <div className="flex-1">
        <p className="text-sm">{text}</p>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {time}
        </p>
      </div>
    </div>
  );
}
