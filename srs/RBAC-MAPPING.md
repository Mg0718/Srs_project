# Role-Based Access Control & Page Content Mapping

## Page Access Matrix

| Page | Admin | Recruiter | Applicant |
|------|-------|-----------|-----------|
| HomePage | ✅ | ✅ | ✅ |
| DashboardPage | ✅ | ✅ | ❌ (Redirect) |
| JobsPage | ✅ | ✅ | ✅ (Read-only) |
| JobDetailsPage | ✅ | ✅ | ✅ |
| ApplicationsPage | ✅ | ✅ | ❌ (Redirect) |
| InterviewsPage | ✅ | ✅ | ✅ (Own only) |
| FeedbackPage | ✅ | ✅ | ✅ (Own only) |
| StatusTrackerPage | ✅ | ✅ | ✅ |
| ReportsPage | ✅ | ❌ (Redirect) | ❌ (Redirect) |
| Login | ✅ (if not logged) | ✅ (if not logged) | ✅ (if not logged) |
| Signup | ✅ (if not logged) | ✅ (if not logged) | ✅ (if not logged) |

---

## What Each Role Sees

### 👤 Admin
- **Dashboard**: Full hiring dashboard with all department stats and KPIs
- **Jobs**: Create, edit, publish, close job postings; view all applications
- **Applications**: View all applications, shortlist, reject, advance candidates
- **Interviews**: Schedule interviews, assign panel, track all candidate interviews
- **Feedback**: View all feedback submissions from interviewers
- **Status Tracker**: View all application status timelines
- **Reports**: Generate comprehensive hiring reports, audit logs, compliance data
- **Navigation**: Access to all menu items

### 👔 Recruiter (Department-Specific Hiring Authority)
- **Dashboard**: Department-specific hiring stats and active requisitions
- **Jobs**: Create and manage job postings for their department; view applications
- **Applications**: Review and manage applications for their postings only
- **Interviews**: Schedule interviews for their candidates; assign panel members
- **Feedback**: Submit and review feedback for interviews conducted in their department
- **Status Tracker**: View application status for their postings
- **Reports**: ❌ No access (redirects to dashboard)
- **Navigation**: All items except Reports

### 📝 Applicant (Job Seeker)
- **HomePage**: Browse featured jobs and system information
- **Jobs**: Browse available job postings (read-only); cannot create/edit
- **Job Details**: View detailed posting with eligibility and responsibilities
- **Applications**: ❌ No access to admin applications page
  - Instead, can view their **own applications** via "My Applications" section
- **Interviews**: View their own scheduled interviews with details (date, time, venue, panel)
  - Cannot see other candidates' interviews
- **Feedback**: View feedback received for their own interviews only
- **Status Tracker**: Track their application status through the hiring pipeline
- **Reports**: ❌ No access
- **Navigation**: Only Jobs, Interviews, Feedback, Status Tracker (minimal menu)

---

## Authentication & Session

### Login Page
- Shows for all unauthenticated users
- Demo credentials:
  - `admin@gov.in / admin123`
  - `recruiter@gov.in / recruiter123`
  - `applicant@gov.in / applicant123`
- After login, redirects to `/dashboard` (admin/recruiter) or `/jobs` (applicant)

### Logout
- Available in top navigation (all roles)
- Clears user session and localStorage
- Redirects to login page

---

## Redirect Behavior

When a user tries to access a page outside their role:
1. User is redirected to `/dashboard`
2. Admin/Recruiter dashboard is shown
3. Applicant is redirected because they have no dashboard access
4. An "Access Denied" message is displayed

When an applicant tries to access `/dashboard`:
- Access denied page shown
- Option to navigate back to `/jobs`

---

## Frontend Implementation

### Navigation Menu (Top Bar)
The navigation menu is dynamically filtered based on user role:

**Admin sees:**
- Dashboard, Jobs, Applications, Interviews, Feedback, Status Tracker, Reports

**Recruiter sees:**
- Dashboard, Jobs, Applications, Interviews, Feedback, Status Tracker
- Reports is hidden

**Applicant sees:**
- Jobs, Interviews, Feedback, Status Tracker
- Dashboard & Applications are hidden

### Page Content Filtering
Each page component receives the `user` object via `useAuth()` hook and conditionally renders:
- Different UI for different roles
- "Own data only" filters for applicants (interviews, feedback)
- Read-only vs editable modes
- Admin-only controls and buttons

---

## Data Visibility Rules

### Dashboard
- **Admin**: All departments, all postings, all KPIs
- **Recruiter**: Their department only, their active postings
- **Applicant**: No access

### Jobs Listing
- **Admin & Recruiter**: Can create, edit, publish, close postings
- **Applicant**: Read-only; shows published jobs matching their qualifications

### Applications
- **Admin**: All applications across all postings
- **Recruiter**: Applications for their postings only
- **Applicant**: View own applications via separate "My Applications" section

### Interviews
- **Admin**: All scheduled interviews across all postings
- **Recruiter**: Interviews for their postings only
- **Applicant**: Only their scheduled interviews

### Feedback
- **Admin**: All feedback submissions
- **Recruiter**: Feedback they submitted or feedback for interviews in their postings
- **Applicant**: Only feedback they received

### Reports
- **Admin**: Full access to all reports, audit logs, compliance data
- **Recruiter**: No access
- **Applicant**: No access

---

## Example User Journeys

### Admin Flow
1. Login as admin@gov.in
2. Dashboard shows all departments and hiring metrics
3. Can browse all jobs, applications, and interviews
4. Can generate detailed reports and audit trails

### Recruiter Flow
1. Login as recruiter@gov.in
2. Dashboard shows their department's hiring stats
3. Can manage their postings and review applications
4. Cannot access Reports section
5. Limited to their department's data

### Applicant Flow
1. Login as applicant@gov.in
2. Redirected to Jobs page (no dashboard access)
3. Browse available positions
4. Apply to jobs
5. Track application status via "Status Tracker"
6. View interview schedule via "Interviews"
7. Check feedback via "Feedback" section
