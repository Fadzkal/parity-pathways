import { Search, Filter, Star, Heart } from 'lucide-react';

const MentorDirectory = () => {
  const mentors = [
    {
      id: 1,
      name: 'Sarah Wijaya',
      title: 'Career Coach & HR Consultant',
      exp: '10+ years in Human Resources and Talent Development.',
      tags: ['Career Development', 'HR & Recruitment', 'Leadership'],
      rating: 4.9,
      reviews: 128,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      id: 2,
      name: 'Nadia Putri',
      title: 'Data Analyst at TechCorp',
      exp: 'Passionate about data and helping people grow in tech.',
      tags: ['Data Analysis', 'Tech Industry', 'Mentoring'],
      rating: 4.8,
      reviews: 96,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      id: 3,
      name: 'Melati Sari',
      title: 'Marketing Manager',
      exp: '8+ years in digital marketing and brand strategy.',
      tags: ['Digital Marketing', 'Branding', 'Communication'],
      rating: 4.9,
      reviews: 74,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      id: 4,
      name: 'Rizky Pratama',
      title: 'Software Engineer',
      exp: 'Experienced in full-stack development and agile teams.',
      tags: ['Software Development', 'Agile', 'Problem Solving'],
      rating: 4.7,
      reviews: 88,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  ];

  return (
    <div className="mentor-directory-page">
      <div className="container">
        
        {/* Header */}
        <div className="page-header animate-fade-up">
          <h1>Find Your Mentor</h1>
          <p>Connect with experienced mentors who can support your growth.</p>
        </div>

        {/* Filters */}
        <div className="filter-bar animate-fade-up delay-100">
          <div className="search-input">
            <Search className="search-icon" size={20} />
            <input type="text" placeholder="Search by name, expertise, or keyword..." />
          </div>
          <select className="filter-select">
            <option>Expertise</option>
          </select>
          <select className="filter-select">
            <option>Industry</option>
          </select>
          <select className="filter-select">
            <option>Availability</option>
          </select>
          <button className="filter-btn">
            <Filter size={18} /> Filter
          </button>
        </div>

        {/* Mentor List */}
        <div className="mentor-list animate-fade-up delay-200">
          {mentors.map((mentor) => (
            <div className="mentor-card" key={mentor.id}>
              <img src={mentor.image} alt={mentor.name} className="mentor-image" />
              <div className="mentor-info">
                <div className="mentor-header">
                  <div>
                    <h3 className="mentor-name">{mentor.name}</h3>
                    <p className="mentor-title">{mentor.title}</p>
                  </div>
                  <span className="mentor-status">{mentor.status}</span>
                </div>
                <p className="mentor-bio">{mentor.exp}</p>
                <div className="mentor-tags">
                  {mentor.tags.map(tag => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="mentor-actions">
                <div className="mentor-rating">
                  <Star className="star" size={16} fill="currentColor" />
                  <span>{mentor.rating}</span>
                  <span className="reviews">({mentor.reviews})</span>
                </div>
                <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="pagination animate-fade-up delay-300">
          <button className="page-btn">{'<'}</button>
          <button className="page-btn active">1</button>
          <button className="page-btn">2</button>
          <button className="page-btn">3</button>
          <button className="page-btn">4</button>
          <button className="page-btn">5</button>
          <button className="page-btn">{'>'}</button>
        </div>

        {/* Footer */}
        <div className="mentor-footer animate-fade-up delay-400">
          <div className="footer-content">
            <div className="footer-icon">
              <Heart size={24} />
            </div>
            <p>Great mentors empower you to see possibilities you never imagined.</p>
          </div>
          <div className="footer-illustration">
             {/* Using simple placeholder styling, or we could generate another image */}
             <div style={{ display: 'flex', gap: '-10px' }}>
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop" style={{ width: 48, height: 48, borderRadius: '50%', border: '3px solid white', zIndex: 5 }} alt="" />
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop" style={{ width: 48, height: 48, borderRadius: '50%', border: '3px solid white', marginLeft: '-15px', zIndex: 4 }} alt="" />
                <img src="https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=64&h=64&fit=crop" style={{ width: 48, height: 48, borderRadius: '50%', border: '3px solid white', marginLeft: '-15px', zIndex: 3 }} alt="" />
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MentorDirectory;
