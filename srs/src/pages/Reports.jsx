import React from 'react';
import { Download, FileText, TrendingUp, Users, Calendar } from 'lucide-react';

export default function Reports() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Reports & Analytics</h1>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Applications" value="248" icon={<Users />} />
          <StatCard title="Interviews Conducted" value="52" icon={<Calendar />} />
          <StatCard title="Selections Made" value="34" icon={<TrendingUp />} />
          <StatCard title="Active Postings" value="12" icon={<FileText />} />
        </div>

        {/* Report Categories */}
        <div className="grid md:grid-cols-2 gap-6">
          <ReportCard
            title="Application Reports"
            description="Detailed reports on applications received, shortlisted, and rejected"
            reports={[
              'Applications by Department',
              'Applications by Status',
              'Applications by Date Range',
              'Candidate Demographics',
            ]}
          />

          <ReportCard
            title="Interview Reports"
            description="Comprehensive interview scheduling and feedback reports"
            reports={[
              'Interview Schedule Report',
              'Interview Feedback Summary',
              'Panel Member Performance',
              'Interview Outcome Analysis',
            ]}
          />

          <ReportCard
            title="Selection Reports"
            description="Reports on selection decisions and hiring outcomes"
            reports={[
              'Selection by Department',
              'Time-to-Fill Analysis',
              'Offer Acceptance Rate',
              'Selection by Job Title',
            ]}
          />

          <ReportCard
            title="Audit Reports"
            description="Compliance and audit trail reports for transparency"
            reports={[
              'Application Status Change Log',
              'Feedback Submission Log',
              'Admin Override Log',
              'System Access Log',
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="border rounded-lg p-6 bg-card">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{title}</span>
        <div className="text-primary">{icon}</div>
      </div>
      <div className="text-3xl font-bold">{value}</div>
    </div>
  );
}

function ReportCard({ title, description, reports }) {
  return (
    <div className="border rounded-lg p-6 bg-card">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <div className="space-y-2">
        {reports.map((report, index) => (
          <button
            key={index}
            className="w-full flex items-center justify-between p-3 border rounded-md hover:bg-muted transition text-left"
          >
            <span className="text-sm">{report}</span>
            <Download className="h-4 w-4 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );
}
