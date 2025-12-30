import React, { useState } from 'react';
import { Search, Filter, Download, Eye } from 'lucide-react';
import db from '../data/db.json';

export default function Applications() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [applications, setApplications] = useState(db.applications);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const exportToPDF = () => {
    const rows = filteredApplications
      .map(
        (app) => `
        <tr>
          <td>${app.candidateName}</td>
          <td>${app.jobTitle}</td>
          <td>${new Date(app.appliedDate).toLocaleDateString()}</td>
          <td>${app.status}</td>
        </tr>`
      )
      .join('');

    const html = `
      <html>
        <head>
          <title>Applications</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 24px; }
            h1 { margin-bottom: 16px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f5f5f5; }
          </style>
        </head>
        <body>
          <h1>Applications</h1>
          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Job Title</th>
                <th>Applied Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </body>
      </html>`;

    const printWindow = window.open('', '', 'width=900,height=650');
    if (!printWindow) return;
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const persistStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:3000/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
    } catch (err) {
      console.error('Failed to update status', err);
    }
  };

  const updateStatus = async (id, status) => {
    setApplications((prev) => prev.map((app) => (app.id === id ? { ...app, status } : app)));
    setSelectedApplication((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
    await persistStatus(id, status);
  };

  const scheduleInterview = async (app) => {
    const status = 'Interview Scheduled';
    await updateStatus(app.id, status);

    // create a basic interview entry
    const interviewPayload = {
      applicationId: app.id,
      candidateName: app.candidateName,
      jobTitle: app.jobTitle,
      date: new Date().toISOString().slice(0, 10),
      time: '10:00 AM',
      mode: 'In-Person',
      venue: 'To be decided',
      panelMembers: ['Panel Member'],
      status: 'Scheduled',
    };

    try {
      await fetch('http://localhost:3000/interviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(interviewPayload),
      });
    } catch (err) {
      console.error('Failed to create interview', err);
    }
  };

  const rejectApplication = async (app) => {
    await updateStatus(app.id, 'Rejected');
  };

  const getStatusColor = (status) => {
    const colors = {
      submitted: 'bg-blue-500/20 text-blue-400',
      shortlisted: 'bg-green-500/20 text-green-400',
      rejected: 'bg-red-500/20 text-red-400',
      interview: 'bg-yellow-500/20 text-yellow-400',
      selected: 'bg-emerald-500/20 text-emerald-400',
    };
    return colors[status] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Applications</h1>
          <p className="text-muted-foreground">
            Manage and review all job applications
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or job title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-md text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex-1 px-4 py-2 bg-background border border-input rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Status</option>
                <option value="submitted">Submitted</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="interview">Interview</option>
                <option value="selected">Selected</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            {/* Export Button */}
            <div>
              <button
                onClick={exportToPDF}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition font-medium"
              >
                <Download className="h-5 w-5" />
                Export PDF
              </button>
            </div>
          </div>
        </div>

        {/* Applications Table */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-background/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Candidate Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Job Title
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Applied Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.length > 0 ? (
                  filteredApplications.map((app) => (
                    <tr key={app.id} className="border-b border-border hover:bg-background/50 transition">
                      <td className="px-6 py-4 text-sm text-foreground font-medium">
                        {app.candidateName}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {app.jobTitle}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {new Date(app.appliedDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            app.status
                          )}`}
                        >
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button
                          onClick={() => setSelectedApplication(app)}
                          className="flex items-center gap-2 px-3 py-1 bg-primary/20 text-primary rounded hover:bg-primary/30 transition text-xs font-medium"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-muted-foreground">
                      No applications found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          {[
            {
              label: 'Total Applications',
              value: applications.length,
              color: 'text-blue-400',
            },
            {
              label: 'Shortlisted',
              value: applications.filter((a) => a.status === 'shortlisted').length,
              color: 'text-green-400',
            },
            {
              label: 'In Interview',
              value: applications.filter((a) => a.status === 'interview').length,
              color: 'text-yellow-400',
            },
            {
              label: 'Selected',
              value: applications.filter((a) => a.status === 'selected').length,
              color: 'text-emerald-400',
            },
          ].map((stat, idx) => (
            <div key={idx} className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Detail Modal */}
        {selectedApplication && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card border border-border rounded-lg max-w-2xl w-full p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {selectedApplication.candidateName}
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    {selectedApplication.jobTitle}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="text-muted-foreground hover:text-foreground text-xl"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                      selectedApplication.status
                    )}`}
                  >
                    {selectedApplication.status.charAt(0).toUpperCase() +
                      selectedApplication.status.slice(1)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Applied Date</p>
                  <p className="text-foreground font-medium">
                    {new Date(selectedApplication.appliedDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Email</p>
                  <p className="text-foreground">{selectedApplication.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Phone</p>
                  <p className="text-foreground">{selectedApplication.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Qualifications</p>
                  <p className="text-foreground">{selectedApplication.qualifications}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Cover Letter</p>
                  <p className="text-foreground">{selectedApplication.coverLetter}</p>
                </div>
              </div>

              <div className="flex gap-3 flex-col sm:flex-row">
                <div className="flex-1 flex gap-2">
                  <button
                    onClick={() => scheduleInterview(selectedApplication)}
                    className="flex-1 px-4 py-2 bg-amber-500 text-black rounded hover:bg-amber-400 transition font-medium"
                  >
                    Schedule Interview
                  </button>
                  <button
                    onClick={() => rejectApplication(selectedApplication)}
                    className="flex-1 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition font-medium"
                  >
                    Reject
                  </button>
                </div>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="flex-1 px-4 py-2 bg-background border border-input rounded hover:bg-accent/10 transition font-medium text-foreground"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
