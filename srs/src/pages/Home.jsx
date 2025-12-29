import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Calendar, FileText, BarChart3, ArrowRight, ChevronDown } from 'lucide-react';
import Navbar from '../components/ui/navbar.jsx'; // Import the Navbar component

// Lazy load the 3D component for better performance
const BeamsHero = lazy(() => import('../components/ui/beams-hero-wrapper.jsx'));

export default function Home() {
  const scrollToFeatures = () => {
    const featuresSection = document.getElementById('features-section');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      <Navbar /> {/* Render the MinimalTopbar component here */}
      {/* Hero Section with 3D Beams Background - Full Screen */}
      <section className="relative h-screen w-full">
        <Suspense fallback={<HeroFallback />}>
          <BeamsHero />
        </Suspense>
        
        {/* Scroll Indicator */}
        <button
          onClick={scrollToFeatures}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-white/80 hover:text-white transition-all animate-bounce cursor-pointer"
          aria-label="Scroll to features"
        >
          <span className="text-sm font-medium">Explore Features</span>
          <ChevronDown className="h-6 w-6" />
        </button>
      </section>

      {/* Features Section - Full Screen */}
      <section 
        id="features-section" 
        className="min-h-screen w-full bg-background flex items-center py-20"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Streamlined recruitment tools designed specifically for government departments
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <FeatureCard
              icon={<Briefcase className="h-8 w-8" />}
              title="Job Posting Management"
              description="Create, update, and close job postings with detailed role descriptions and eligibility criteria"
              link="/jobs"
            />
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Applicant Management"
              description="Review, shortlist, and manage applications with complete candidate profiles"
              link="/applications"
            />
            <FeatureCard
              icon={<Calendar className="h-8 w-8" />}
              title="Interview Scheduling"
              description="Schedule interviews, assign panel members, and send automated notifications"
              link="/interviews"
            />
            <FeatureCard
              icon={<FileText className="h-8 w-8" />}
              title="Feedback & Evaluation"
              description="Submit structured feedback and maintain evaluation records for audit"
              link="/feedback"
            />
            <FeatureCard
              icon={<BarChart3 className="h-8 w-8" />}
              title="Reporting & Analytics"
              description="Generate comprehensive reports for compliance and audit reviews"
              link="/reports"
            />
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Status Tracking"
              description="Track hiring status from application to appointment"
              link="/status"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

// Fallback component while 3D assets load
function HeroFallback() {
  return (
    <div className="relative min-h-[600px] bg-black text-white">
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Government Front Desk Employee
          <br />
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Hiring System
          </span>
        </h1>
        <p className="text-xl mb-8 text-white/90">
          Streamlined recruitment process for government departments
        </p>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, link }) {
  return (
    <Link to={link} className="group block h-full">
      <div className="border border-border rounded-xl p-8 hover:shadow-2xl hover:border-primary/50 transition-all duration-300 h-full bg-card hover:bg-accent/5 transform hover:-translate-y-1">
        <div className="text-primary mb-4 transform group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
        <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
          Learn more <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
