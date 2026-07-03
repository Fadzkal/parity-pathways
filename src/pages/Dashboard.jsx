import { Link } from 'react-router-dom';
import { Users, BookOpen, Briefcase, Users2, Calendar, MapPin } from 'lucide-react';
import heroImg from '../assets/hero_illustration.png';

const Dashboard = () => {
  const features = [
    {
      title: 'Find a Mentor',
      desc: 'Connect with experienced mentors who can guide your career.',
      link: '/mentors',
      linkText: 'Browse Mentors →',
      icon: <Users size={24} />,
      color: 'purple'
    },
    {
      title: 'Training & Courses',
      desc: 'Build new skills with our curated training and workshops.',
      link: '/training',
      linkText: 'See Courses →',
      icon: <BookOpen size={24} />,
      color: 'orange'
    },
    {
      title: 'Job Opportunities',
      desc: 'Discover flexible and inclusive job opportunities that fit your life.',
      link: '/jobs',
      linkText: 'See Jobs →',
      icon: <Briefcase size={24} />,
      color: 'green'
    },
    {
      title: 'Community',
      desc: 'Join a supportive community and expand your network.',
      link: '/community',
      linkText: 'Join Now →',
      icon: <Users2 size={24} />,
      color: 'yellow'
    }
  ];

  const events = [
    {
      date: { day: '24', month: 'MAY' },
      title: 'Building Confidence Workshop',
      time: '10:00 AM - 12:00 PM',
      location: 'Online'
    },
    {
      date: { day: '28', month: 'MAY' },
      title: 'Women in Leadership Talkshow',
      time: '01:00 PM - 03:00 PM',
      location: 'Online'
    },
    {
      date: { day: '02', month: 'JUN' },
      title: 'CV & Interview Skills Training',
      time: '10:00 AM - 12:00 PM',
      location: 'Online'
    }
  ];

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Hero Section */}
        <section className="hero-section animate-fade-up">
          <div className="hero-content">
            <h1>Your Future,<br/>Your Choice.</h1>
            <p>We help you build skills, connect with mentors, and access flexible opportunities for an equal tomorrow.</p>
            <button className="btn-primary">Explore Opportunities</button>
          </div>
          <div className="hero-image">
            <img src={heroImg} alt="Women collaborating" />
          </div>
        </section>

        {/* Welcome Section */}
        <section className="welcome-section animate-fade-up delay-100">
          <h2>Welcome back, Alya! 👋</h2>
          <p>Let's continue your journey and achieve your goals.</p>
        </section>

        {/* Features Grid */}
        <section className="features-grid animate-fade-up delay-200">
          {features.map((feature, idx) => (
            <div className="feature-card" key={idx}>
              <div className={`icon-wrapper ${feature.color}`}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
              <Link to={feature.link} className="feature-link">
                {feature.linkText}
              </Link>
            </div>
          ))}
        </section>

        {/* Events Section */}
        <section className="events-section animate-fade-up delay-300">
          <div className="events-header">
            <h3><Calendar size={20} className="text-primary" /> Upcoming Events</h3>
            <Link to="/events" className="view-all">View All</Link>
          </div>
          <div className="events-grid">
            {events.map((evt, idx) => (
              <div className="event-card" key={idx}>
                <div className="event-date">
                  <span className="day">{evt.date.day}</span>
                  <span className="month">{evt.date.month}</span>
                </div>
                <div className="event-details">
                  <h4>{evt.title}</h4>
                  <p>{evt.time}</p>
                  <p><MapPin size={14} /> {evt.location}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Banner */}
        <section className="banner-footer animate-fade-up delay-400">
          <h2>"Empowered people empower people."</h2>
          <div className="banner-illustration">
             {/* We can use CSS shapes or just keep it simple */}
             <Users size={64} opacity={0.5} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
