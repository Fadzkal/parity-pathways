import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  Users, Briefcase, GraduationCap, Activity, LayoutDashboard, 
  Settings, ArrowLeft, Search, Edit2, Trash2, Bell, Shield, 
  CreditCard, UserCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const data = [
    { name: 'Jan', users: 400, jobs: 240 },
    { name: 'Feb', users: 300, jobs: 139 },
    { name: 'Mar', users: 200, jobs: 980 },
    { name: 'Apr', users: 278, jobs: 390 },
    { name: 'May', users: 189, jobs: 480 },
    { name: 'Jun', users: 239, jobs: 380 },
    { name: 'Jul', users: 349, jobs: 430 },
  ];

  const recentUsers = [
    { id: 1, name: 'Budi Santoso', email: 'budi@example.com', role: 'Mentee', status: 'Active', date: '2026-07-03' },
    { id: 2, name: 'Siti Aminah', email: 'siti@example.com', role: 'Mentor', status: 'Active', date: '2026-07-02' },
    { id: 3, name: 'John Doe', email: 'john@techcorp.com', role: 'Employer', status: 'Pending', date: '2026-07-01' },
    { id: 4, name: 'Alya Rahma', email: 'alya@example.com', role: 'Mentee', status: 'Active', date: '2026-06-30' },
    { id: 5, name: 'Reza Pratama', email: 'reza@example.com', role: 'Mentor', status: 'Inactive', date: '2026-06-28' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return { bg: '#dcfce7', text: '#166534' };
      case 'Pending': return { bg: '#fef9c3', text: '#854d0e' };
      case 'Inactive': return { bg: '#fee2e2', text: '#991b1b' };
      default: return { bg: '#f3f4f6', text: '#374151' };
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-body, #f8fafc)', fontFamily: "'Inter', sans-serif" }}>
      {/* Sidebar */}
      <aside style={{ width: '280px', background: 'var(--bg-card, #ffffff)', borderRight: '1px solid var(--border-color, #e2e8f0)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid var(--border-color, #e2e8f0)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '-0.5px' }}>Parity Pathways</h2>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-light, #64748b)', fontWeight: '500' }}>Admin Workstation</span>
        </div>
        
        <nav style={{ padding: '2rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
          <button onClick={() => setActiveTab('overview')} style={sidebarBtnStyle(activeTab === 'overview')}>
            <LayoutDashboard size={20} />
            Overview
          </button>
          <button onClick={() => setActiveTab('users')} style={sidebarBtnStyle(activeTab === 'users')}>
            <Users size={20} />
            User Management
          </button>
          <button onClick={() => setActiveTab('settings')} style={sidebarBtnStyle(activeTab === 'settings')}>
            <Settings size={20} />
            System Settings
          </button>
        </nav>

        <div style={{ padding: '1.5rem 1rem', borderTop: '1px solid var(--border-color, #e2e8f0)' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-light, #64748b)', textDecoration: 'none', padding: '0.75rem 1rem', borderRadius: '8px', fontWeight: '500', transition: 'background 0.2s' }} onMouseEnter={e => e.target.style.background = '#f1f5f9'} onMouseLeave={e => e.target.style.background = 'transparent'}>
            <ArrowLeft size={20} />
            Exit to App
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flexGrow: 1, padding: '2.5rem 3.5rem', overflowY: 'auto' }}>
        {activeTab === 'overview' && (
          <div className="fade-in">
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'var(--text-color, #0f172a)' }}>
                  {t('admin.title', 'Dashboard Overview')}
                </h1>
                <p style={{ color: 'var(--text-light, #64748b)', marginTop: '0.5rem', fontSize: '1rem' }}>
                  {t('admin.overview', 'Monitor platform metrics and recent activities.')}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button style={actionBtnStyle}>Download Report</button>
              </div>
            </header>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '1.5rem',
              marginBottom: '3rem' 
            }}>
              <div style={statCardStyle}>
                <div style={iconWrapperStyle('var(--primary)')}><Users size={24} /></div>
                <div>
                  <h3 style={statTitleStyle}>{t('admin.totalUsers', 'Total Users')}</h3>
                  <p style={statValueStyle}>12,450</p>
                </div>
              </div>
              <div style={statCardStyle}>
                <div style={iconWrapperStyle('#10b981')}><GraduationCap size={24} /></div>
                <div>
                  <h3 style={statTitleStyle}>{t('admin.activeMentors', 'Active Mentors')}</h3>
                  <p style={statValueStyle}>845</p>
                </div>
              </div>
              <div style={statCardStyle}>
                <div style={iconWrapperStyle('#f59e0b')}><Briefcase size={24} /></div>
                <div>
                  <h3 style={statTitleStyle}>{t('admin.jobsPosted', 'Jobs Posted')}</h3>
                  <p style={statValueStyle}>3,210</p>
                </div>
              </div>
              <div style={statCardStyle}>
                <div style={iconWrapperStyle('#ef4444')}><Activity size={24} /></div>
                <div>
                  <h3 style={statTitleStyle}>Platform Traffic</h3>
                  <p style={statValueStyle}>+14%</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', xlGridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
              <div style={cardStyle}>
                <h2 style={cardTitleStyle}>Growth Overview</h2>
                <div style={{ width: '100%', height: '350px' }}>
                  <ResponsiveContainer>
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <Tooltip cursor={{fill: 'rgba(0,0,0,0.02)'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Bar dataKey="users" fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                      <Bar dataKey="jobs" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'users' && (
          <div className="fade-in">
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'var(--text-color, #0f172a)' }}>User Management</h1>
                <p style={{ color: 'var(--text-light, #64748b)', marginTop: '0.5rem', fontSize: '1rem' }}>Manage accounts, roles, and platform access.</p>
              </div>
              <button style={{ ...actionBtnStyle, background: 'var(--primary)', color: 'white', border: 'none' }}>+ Add New User</button>
            </header>

            <div style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', width: '300px' }}>
                  <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input type="text" placeholder="Search users by name or email..." style={inputStyle(true)} />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select style={{ ...inputStyle(false), width: 'auto' }}>
                    <option>All Roles</option>
                    <option>Mentee</option>
                    <option>Mentor</option>
                    <option>Employer</option>
                  </select>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: '0.875rem' }}>
                      <th style={{ padding: '1rem' }}>Name & Email</th>
                      <th style={{ padding: '1rem' }}>Role</th>
                      <th style={{ padding: '1rem' }}>Status</th>
                      <th style={{ padding: '1rem' }}>Joined Date</th>
                      <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map(user => (
                      <tr key={user.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                        <td style={{ padding: '1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', fontWeight: 'bold' }}>
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <p style={{ fontWeight: '600', color: '#0f172a', margin: 0 }}>{user.name}</p>
                              <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '1rem', color: '#475569', fontWeight: '500' }}>{user.role}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ 
                            padding: '4px 10px', 
                            borderRadius: '20px', 
                            fontSize: '0.75rem', 
                            fontWeight: '600',
                            backgroundColor: getStatusColor(user.status).bg,
                            color: getStatusColor(user.status).text
                          }}>
                            {user.status}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', color: '#64748b', fontSize: '0.875rem' }}>{user.date}</td>
                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                          <button style={iconBtnStyle} title="Edit"><Edit2 size={18} /></button>
                          <button style={{ ...iconBtnStyle, color: '#ef4444' }} title="Delete"><Trash2 size={18} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="fade-in">
            <header style={{ marginBottom: '2.5rem' }}>
              <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', color: 'var(--text-color, #0f172a)' }}>System Settings</h1>
              <p style={{ color: 'var(--text-light, #64748b)', marginTop: '0.5rem', fontSize: '1rem' }}>Configure platform preferences and security.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '3rem' }}>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <button style={settingsNavBtnStyle(true)}><UserCircle size={18} /> General</button>
                <button style={settingsNavBtnStyle(false)}><Shield size={18} /> Security</button>
                <button style={settingsNavBtnStyle(false)}><Bell size={18} /> Notifications</button>
                <button style={settingsNavBtnStyle(false)}><CreditCard size={18} /> Billing</button>
              </nav>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={cardStyle}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', color: '#0f172a' }}>Platform Information</h3>
                  <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div>
                      <label style={labelStyle}>Platform Name</label>
                      <input type="text" defaultValue="Parity Pathways" style={inputStyle()} />
                    </div>
                    <div>
                      <label style={labelStyle}>Support Email</label>
                      <input type="email" defaultValue="support@paritypathways.com" style={inputStyle()} />
                    </div>
                    <div>
                      <label style={labelStyle}>Timezone</label>
                      <select style={inputStyle()}>
                        <option>Asia/Jakarta (GMT+7)</option>
                        <option>UTC (GMT+0)</option>
                        <option>America/New_York (GMT-5)</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end' }}>
                    <button style={{ ...actionBtnStyle, background: 'var(--primary)', color: 'white', border: 'none' }}>Save Changes</button>
                  </div>
                </div>

                <div style={cardStyle}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', color: '#0f172a' }}>Feature Flags</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                      <div>
                        <p style={{ fontWeight: '500', color: '#0f172a', margin: 0 }}>Enable Mentorship Matching</p>
                        <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>Allow AI to auto-match mentors and mentees.</p>
                      </div>
                      <div style={{ width: '44px', height: '24px', background: 'var(--primary)', borderRadius: '12px', position: 'relative' }}>
                        <div style={{ width: '18px', height: '18px', background: 'white', borderRadius: '50%', position: 'absolute', right: '3px', top: '3px' }}></div>
                      </div>
                    </label>
                    <hr style={{ border: 'none', borderTop: '1px solid #f1f5f9' }} />
                    <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                      <div>
                        <p style={{ fontWeight: '500', color: '#0f172a', margin: 0 }}>Public Job Board</p>
                        <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>Allow non-registered users to view job posts.</p>
                      </div>
                      <div style={{ width: '44px', height: '24px', background: '#e2e8f0', borderRadius: '12px', position: 'relative' }}>
                        <div style={{ width: '18px', height: '18px', background: 'white', borderRadius: '50%', position: 'absolute', left: '3px', top: '3px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}></div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// UI Components & Styles
const sidebarBtnStyle = (active) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.875rem 1.25rem',
  borderRadius: '12px',
  border: 'none',
  background: active ? 'var(--primary)' : 'transparent',
  color: active ? '#ffffff' : 'var(--text-light, #64748b)',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'all 0.2s',
  boxShadow: active ? '0 4px 6px -1px rgba(88, 60, 154, 0.3)' : 'none'
});

const statCardStyle = {
  background: 'var(--bg-card, #ffffff)',
  padding: '1.5rem',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  gap: '1.25rem',
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  transition: 'transform 0.2s, box-shadow 0.2s',
  cursor: 'pointer',
  border: '1px solid #f1f5f9'
};

const iconWrapperStyle = (color) => ({
  background: `${color}15`,
  color: color,
  padding: '14px',
  borderRadius: '14px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});

const statTitleStyle = {
  fontSize: '0.875rem',
  color: 'var(--text-light, #64748b)',
  fontWeight: '600',
  marginBottom: '0.25rem',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const statValueStyle = {
  fontSize: '1.75rem',
  fontWeight: '800',
  color: 'var(--text-color, #0f172a)'
};

const cardStyle = {
  background: 'var(--bg-card, #ffffff)', 
  padding: '2rem', 
  borderRadius: '16px', 
  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  border: '1px solid #f1f5f9'
};

const cardTitleStyle = {
  fontSize: '1.25rem', 
  fontWeight: '700',
  marginBottom: '2rem', 
  color: 'var(--text-color, #0f172a)'
};

const actionBtnStyle = {
  padding: '0.625rem 1.25rem',
  borderRadius: '8px',
  border: '1px solid #e2e8f0',
  background: 'white',
  color: '#0f172a',
  fontWeight: '600',
  fontSize: '0.875rem',
  cursor: 'pointer',
  transition: 'all 0.2s',
  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
};

const iconBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: '#64748b',
  cursor: 'pointer',
  padding: '6px',
  borderRadius: '6px',
  transition: 'background 0.2s'
};

const inputStyle = (hasIcon = false) => ({
  width: '100%',
  padding: `0.625rem 1rem 0.625rem ${hasIcon ? '2.5rem' : '1rem'}`,
  borderRadius: '8px',
  border: '1px solid #cbd5e1',
  fontSize: '0.875rem',
  outline: 'none',
  color: '#0f172a',
  background: '#ffffff'
});

const labelStyle = {
  display: 'block',
  fontSize: '0.875rem',
  fontWeight: '600',
  color: '#334155',
  marginBottom: '0.5rem'
};

const settingsNavBtnStyle = (active) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: 'none',
  background: active ? '#f1f5f9' : 'transparent',
  color: active ? '#0f172a' : '#64748b',
  fontWeight: '600',
  fontSize: '0.875rem',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'background 0.2s'
});

export default AdminDashboard;
