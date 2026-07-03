import { Search, PlayCircle, BookOpen, Clock } from 'lucide-react';

const Training = () => {
  const courses = [
    {
      id: 1,
      title: 'Leadership Fundamentals',
      instructor: 'Sarah Wijaya',
      duration: '4 Weeks',
      lessons: 12,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400&h=250',
      category: 'Leadership',
      color: 'purple'
    },
    {
      id: 2,
      title: 'Data Analysis for Beginners',
      instructor: 'Nadia Putri',
      duration: '6 Weeks',
      lessons: 24,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400&h=250',
      category: 'Data Science',
      color: 'orange'
    },
    {
      id: 3,
      title: 'Digital Marketing Strategy',
      instructor: 'Melati Sari',
      duration: '3 Weeks',
      lessons: 15,
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=400&h=250',
      category: 'Marketing',
      color: 'green'
    },
    {
      id: 4,
      title: 'Public Speaking Mastery',
      instructor: 'Budi Santoso',
      duration: '2 Weeks',
      lessons: 8,
      image: 'https://images.unsplash.com/photo-1475721025599-dfa514e81d0a?auto=format&fit=crop&q=80&w=400&h=250',
      category: 'Communication',
      color: 'yellow'
    }
  ];

  return (
    <div className="training-page page-container">
      <div className="container">
        
        {/* Header */}
        <div className="page-header animate-fade-up">
          <h1>Training & Courses</h1>
          <p>Build new skills with our curated training and workshops to advance your career.</p>
        </div>

        {/* Filters */}
        <div className="filter-bar animate-fade-up delay-100">
          <div className="search-input">
            <Search className="search-icon" size={20} />
            <input type="text" placeholder="Search for courses, topics, or instructors..." />
          </div>
          <select className="filter-select">
            <option>Category</option>
          </select>
          <select className="filter-select">
            <option>Level</option>
          </select>
        </div>

        {/* Course Grid */}
        <div className="course-grid animate-fade-up delay-200">
          {courses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="course-image-wrapper">
                <img src={course.image} alt={course.title} className="course-image" />
                <div className={`course-badge bg-${course.color}`}>
                  {course.category}
                </div>
              </div>
              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-instructor">By {course.instructor}</p>
                <div className="course-meta">
                  <span><Clock size={16} /> {course.duration}</span>
                  <span><BookOpen size={16} /> {course.lessons} Lessons</span>
                </div>
                <button className="btn-primary w-full mt-4">
                  <PlayCircle size={18} /> Start Learning
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Training;
