import { MessageSquare, Users, ThumbsUp, Share2 } from 'lucide-react';

const Community = () => {
  const posts = [
    {
      id: 1,
      author: 'Alya',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      time: '2 hours ago',
      content: 'Just finished my first mentoring session with Sarah! She gave me amazing insights on how to transition into a tech career. Highly recommend booking a session if you are feeling stuck!',
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      author: 'Diana Fitri',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      time: '5 hours ago',
      content: 'Hello everyone! I am looking for a study buddy for the upcoming Data Analysis course. Anyone interested in teaming up and holding each other accountable?',
      likes: 15,
      comments: 12
    }
  ];

  const groups = [
    { name: 'Women in Tech', members: '1.2k' },
    { name: 'Freelance & Remote Work', members: '850' },
    { name: 'Career Changers', members: '920' },
  ];

  return (
    <div className="community-page page-container">
      <div className="container">
        
        <div className="page-header animate-fade-up">
          <h1>Community Forum</h1>
          <p>Join a supportive community, share your journey, and expand your network.</p>
        </div>

        <div className="community-layout animate-fade-up delay-100">
          {/* Main Feed */}
          <div className="community-feed">
            <div className="create-post-card">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Profile" className="create-post-avatar" />
              <input type="text" placeholder="Share your thoughts or ask a question..." className="create-post-input" />
              <button className="btn-primary">Post</button>
            </div>

            {posts.map((post) => (
              <div className="post-card" key={post.id}>
                <div className="post-header">
                  <img src={post.avatar} alt={post.author} className="post-avatar" />
                  <div>
                    <h4 className="post-author">{post.author}</h4>
                    <span className="post-time">{post.time}</span>
                  </div>
                </div>
                <p className="post-content">{post.content}</p>
                <div className="post-actions">
                  <button className="post-action-btn"><ThumbsUp size={18} /> {post.likes} Likes</button>
                  <button className="post-action-btn"><MessageSquare size={18} /> {post.comments} Comments</button>
                  <button className="post-action-btn"><Share2 size={18} /> Share</button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="community-sidebar">
            <div className="sidebar-card">
              <h3>Popular Groups</h3>
              <div className="group-list">
                {groups.map((group, idx) => (
                  <div className="group-item" key={idx}>
                    <div className="group-icon"><Users size={20} /></div>
                    <div className="group-info">
                      <h4>{group.name}</h4>
                      <span>{group.members} Members</span>
                    </div>
                    <button className="btn-secondary btn-sm">Join</button>
                  </div>
                ))}
              </div>
              <button className="view-all-groups">Explore More Groups →</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Community;
