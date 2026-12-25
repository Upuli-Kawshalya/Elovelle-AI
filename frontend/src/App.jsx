
import { useState } from 'react';
import {
  Home,
  Mic,
  History,
  BarChart3,
  Settings,
  Menu,
  Bell,
  UserRound,
  Sparkles,
  X,
  Clock,
  Target,
  ChevronRight,
} from 'lucide-react';

import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navigation = [
    { name: 'Dashboard', icon: Home },
    { name: 'Practice', icon: Mic },
    { name: 'My Progress', icon: BarChart3 },
    { name: 'History', icon: History },
  ];

  const navigateTo = (page) => {
    setActivePage(page);
    setShowNotifications(false);
  };

  const renderDashboard = () => (
    <>
      <section className="welcome-section">
        <span className="eyebrow">
          YOUR PERSONAL AI SPEECH COACH
        </span>

        <h1>
          Welcome to your
          <br />
          <span>speaking journey.</span>
        </h1>

        <p>
          Build confidence, improve your delivery, and discover
          the power of your voice.
        </p>
      </section>

      <section className="practice-card">
        <div className="practice-text">
          <span className="card-eyebrow">READY TO GROW?</span>

          <h2>Your next great speech starts here.</h2>

          <p>
            Start a practice session and receive
            personalized AI feedback.
          </p>

          <button
            className="primary-button"
            onClick={() => navigateTo('Practice')}
          >
            <Mic size={18} />
            Start Practicing
          </button>
        </div>

        <div className="mic-decoration">
          <Mic size={70} strokeWidth={1.2} />
          <Sparkles className="sparkle" size={25} />
        </div>
      </section>

      <section className="stats-section">
        <div className="section-heading">
          <h2>Your overview</h2>
          <span>YOUR LEARNING JOURNEY</span>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span>Practice Sessions</span>
            <h3>0</h3>
            <small>Start your first session</small>
          </div>

          <div className="stat-card">
            <span>Speaking Time</span>
            <h3>0 min</h3>
            <small>Your total practice time</small>
          </div>

          <div className="stat-card">
            <span>Average Score</span>
            <h3>--</h3>
            <small>Complete a practice first</small>
          </div>
        </div>
      </section>
    </>
  );

  const renderPractice = () => (
    <section className="welcome-section">
      <span className="eyebrow">YOUR SPEECH PRACTICE</span>

      <h1>
        Let's practice your
        <br />
        <span>voice.</span>
      </h1>

      <p>
        Your speech recording and AI feedback workspace.
        Get ready to improve your speaking skills.
      </p>

      <div className="practice-card">
        <div className="practice-text">
          <span className="card-eyebrow">PRACTICE SESSION</span>
          <h2>Ready to find your voice?</h2>
          <p>
            Your recording workspace will be available here.
          </p>
        </div>

        <div className="mic-decoration">
          <Mic size={70} strokeWidth={1.2} />
        </div>
      </div>
    </section>
  );

  const renderProgress = () => (
    <section className="welcome-section">
      <span className="eyebrow">YOUR IMPROVEMENT</span>

      <h1>
        Your speaking
        <br />
        <span>progress.</span>
      </h1>

      <p>
        Track your development and discover how your
        speaking skills improve over time.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <Target size={22} />
          <h3>--</h3>
          <span>Overall Performance</span>
        </div>

        <div className="stat-card">
          <Clock size={22} />
          <h3>0 min</h3>
          <span>Total Practice Time</span>
        </div>

        <div className="stat-card">
          <BarChart3 size={22} />
          <h3>0</h3>
          <span>Completed Sessions</span>
        </div>
      </div>
    </section>
  );

  const renderHistory = () => (
    <section className="welcome-section">
      <span className="eyebrow">YOUR PREVIOUS SESSIONS</span>

      <h1>
        Practice
        <br />
        <span>history.</span>
      </h1>

      <p>
        Review your previous speaking practice sessions
        and feedback.
      </p>

      <div className="practice-card">
        <div className="practice-text">
          <h2>No sessions yet.</h2>
          <p>
            Your completed practice sessions will appear here.
          </p>

          <button
            className="primary-button"
            onClick={() => navigateTo('Practice')}
          >
            <Mic size={18} />
            Start Your First Session
          </button>
        </div>
      </div>
    </section>
  );

  const renderSettings = () => (
    <section className="welcome-section">
      <span className="eyebrow">PERSONALIZE YOUR EXPERIENCE</span>

      <h1>
        Your
        <br />
        <span>settings.</span>
      </h1>

      <p>
        Manage your Elovelle AI preferences and account settings.
      </p>

      <div className="stat-card">
        <UserRound size={24} />
        <h3>Elovelle User</h3>
        <span>Free Account</span>
        <p>Account management features will be added later.</p>
      </div>
    </section>
  );

  const pageContent = {
    Dashboard: renderDashboard,
    Practice: renderPractice,
    'My Progress': renderProgress,
    History: renderHistory,
    Settings: renderSettings,
  };

  return (
    <div className="app-container">

      {sidebarOpen && (
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">
              <Sparkles size={22} />
            </div>

            <div>
              <h2>Elovelle</h2>
              <span>AI SPEECH COACH</span>
            </div>
          </div>

          <div className="sidebar-label">MENU</div>

          <nav>
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`nav-item ${
                    activePage === item.name ? 'active' : ''
                  }`}
                  onClick={() => navigateTo(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="sidebar-bottom">
            <button
              className={`nav-item ${
                activePage === 'Settings' ? 'active' : ''
              }`}
              onClick={() => navigateTo('Settings')}
            >
              <Settings size={19} />
              <span>Settings</span>
            </button>

            <div className="profile">
              <div className="avatar">E</div>

              <div>
                <strong>Elovelle User</strong>
                <span>Free Account</span>
              </div>
            </div>
          </div>
        </aside>
      )}

      <main className="main-content">

        <header className="topbar">
          <button
            className="icon-button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <div className="topbar-right">
            <button
              className="icon-button"
              onClick={() => setShowNotifications(!showNotifications)}
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>

            
<div className="profile-menu-wrapper">
  <button
    className="user-avatar"
    onClick={() => {
      setShowProfile(!showProfile);
      setShowNotifications(false);
    }}
    aria-label="Open profile menu"
  >
    <UserRound size={19} />
  </button>

  {showProfile && (
    <div className="profile-dropdown">
      <div className="profile-dropdown-header">
        <div className="avatar">E</div>
        <div>
          <strong>Elovelle User</strong>
          <span>Free Account</span>
        </div>
      </div>

      <div className="dropdown-divider" />

      <button onClick={() => {
        navigateTo('Settings');
        setShowProfile(false);
      }}>
        <Settings size={17} />
        Account Settings
      </button>

      <button onClick={() => setShowProfile(false)}>
        <X size={17} />
        Close Menu
      </button>
    </div>
  )}
</div>

          </div>
        </header>

        {showNotifications && (
          <div className="stat-card notification-panel">
            <strong>Notifications</strong>
            <p>You are all caught up!</p>
            <small>New updates will appear here.</small>
          </div>
        )}

        <div className="page-content">
          {pageContent[activePage]()}
        </div>

        <footer className="app-footer">
          <span>Elovelle AI</span>
          <span>Find your voice. Build your confidence.</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
