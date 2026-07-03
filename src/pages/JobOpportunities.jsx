import { Search, Briefcase, MapPin, DollarSign, Building } from 'lucide-react';

const JobOpportunities = () => {
  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp',
      location: 'Remote',
      type: 'Full-time',
      salary: '$80k - $120k',
      logo: 'https://ui-avatars.com/api/?name=TC&background=583c9a&color=fff'
    },
    {
      id: 2,
      title: 'Digital Marketing Specialist',
      company: 'Creative Agency',
      location: 'Jakarta, Hybrid',
      type: 'Part-time',
      salary: 'Negotiable',
      logo: 'https://ui-avatars.com/api/?name=CA&background=059669&color=fff'
    },
    {
      id: 3,
      title: 'Data Analyst',
      company: 'Fintech Solutions',
      location: 'Remote',
      type: 'Contract',
      salary: '$50k - $70k',
      logo: 'https://ui-avatars.com/api/?name=FS&background=ea580c&color=fff'
    },
    {
      id: 4,
      title: 'UX/UI Designer',
      company: 'Design Studio',
      location: 'Bandung, On-site',
      type: 'Full-time',
      salary: 'Rp 15M - 20M',
      logo: 'https://ui-avatars.com/api/?name=DS&background=d97706&color=fff'
    }
  ];

  return (
    <div className="jobs-page page-container">
      <div className="container">
        
        {/* Header */}
        <div className="page-header animate-fade-up">
          <h1>Job Opportunities</h1>
          <p>Discover flexible and inclusive job opportunities that fit your life.</p>
        </div>

        {/* Filters */}
        <div className="filter-bar animate-fade-up delay-100">
          <div className="search-input">
            <Search className="search-icon" size={20} />
            <input type="text" placeholder="Search jobs by title, company, or keywords..." />
          </div>
          <select className="filter-select">
            <option>Job Type</option>
          </select>
          <select className="filter-select">
            <option>Location</option>
          </select>
        </div>

        {/* Job List */}
        <div className="job-list animate-fade-up delay-200">
          {jobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div className="job-header">
                <img src={job.logo} alt={job.company} className="job-logo" />
                <div className="job-info">
                  <h3 className="job-title">{job.title}</h3>
                  <div className="job-company">
                    <Building size={16} /> {job.company}
                  </div>
                </div>
                <div className="job-type-badge">{job.type}</div>
              </div>
              <div className="job-details">
                <span className="job-detail-item"><MapPin size={16} /> {job.location}</span>
                <span className="job-detail-item"><DollarSign size={16} /> {job.salary}</span>
                <span className="job-detail-item"><Briefcase size={16} /> Flexible Hours</span>
              </div>
              <div className="job-actions">
                <button className="btn-secondary">View Details</button>
                <button className="btn-primary">Apply Now</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default JobOpportunities;
