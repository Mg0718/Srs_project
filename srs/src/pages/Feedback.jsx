import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, FileText } from 'lucide-react';
import data from '../data/db.json';

export default function Feedback() {
  const navigate = useNavigate();
  const feedbackData = data.feedbackForm;
  const [formData, setFormData] = useState({
    candidateName: feedbackData.candidateName,
    jobTitle: feedbackData.jobTitle,
    interviewDate: feedbackData.interviewDate,
    communication: 0,
    technical: 0,
    attitude: 0,
    overall: 0,
    comments: '',
    recommendation: '',
  });

  const handleRatingChange = (field, rating) => {
    setFormData((prev) => ({ ...prev, [field]: rating }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback submitted:', formData);
    // TODO: Submit to backend
    alert('Feedback submitted successfully!');
    navigate('/interviews');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="border rounded-lg p-6 bg-card">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Interview Feedback</h1>
              <p className="text-sm text-muted-foreground">Submit evaluation for the candidate</p>
            </div>
          </div>

          {/* Candidate Info */}
          <div className="mb-6 p-4 bg-muted rounded-md">
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Candidate</p>
                <p className="font-medium">{formData.candidateName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Position</p>
                <p className="font-medium">{formData.jobTitle}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Interview Date</p>
                <p className="font-medium">{new Date(formData.interviewDate).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Rating Sections */}
            <RatingSection
              title="Communication Skills"
              description="Clarity, articulation, and language proficiency"
              value={formData.communication}
              onChange={(rating) => handleRatingChange('communication', rating)}
            />

            <RatingSection
              title="Technical Knowledge"
              description="Job-relevant skills and understanding"
              value={formData.technical}
              onChange={(rating) => handleRatingChange('technical', rating)}
            />

            <RatingSection
              title="Attitude & Demeanor"
              description="Professionalism, confidence, and interpersonal skills"
              value={formData.attitude}
              onChange={(rating) => handleRatingChange('attitude', rating)}
            />

            <RatingSection
              title="Overall Impression"
              description="General suitability for the position"
              value={formData.overall}
              onChange={(rating) => handleRatingChange('overall', rating)}
            />

            {/* Comments */}
            <div>
              <label className="block text-sm font-medium mb-2">Detailed Comments</label>
              <textarea
                name="comments"
                value={formData.comments}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 py-2 rounded-md border bg-background focus:outline-none focus:ring-2"
                placeholder="Provide detailed observations and feedback..."
                required
              />
            </div>

            {/* Recommendation */}
            <div>
              <label className="block text-sm font-medium mb-2">Recommendation</label>
              <select
                name="recommendation"
                value={formData.recommendation}
                onChange={handleChange}
                className="w-full h-10 px-3 rounded-md border bg-background focus:outline-none focus:ring-2"
                required
              >
                <option value="">Select recommendation</option>
                <option value="Strongly Recommend">Strongly Recommend</option>
                <option value="Recommend">Recommend</option>
                <option value="Neutral">Neutral</option>
                <option value="Not Recommend">Not Recommend</option>
              </select>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-md font-semibold hover:bg-primary/90 transition"
              >
                Submit Feedback
              </button>
              <button
                type="button"
                onClick={() => navigate('/interviews')}
                className="px-6 py-3 border rounded-md hover:bg-muted transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function RatingSection({ title, description, value, onChange }) {
  return (
    <div className="pb-4 border-b">
      <div className="mb-3">
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            className="focus:outline-none transition"
          >
            <Star
              className={`h-8 w-8 ${
                rating <= value ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
        <span className="ml-2 text-sm text-muted-foreground self-center">
          {value > 0 ? `${value}/5` : 'Not rated'}
        </span>
      </div>
    </div>
  );
}
