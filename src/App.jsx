import { useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage.jsx';
import { DataPage } from './pages/DataPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { SearchBar } from './components/SearchBar';
import { UseGitprofileData } from './hooks/UseGitprofileData.jsx';
import './App.css';
import LeaderboardPage from './pages/leaderboardPage.jsx';


function App() {
  const API_BASE = import.meta.env.DEV
    ? 'http://localhost:3001'
    : 'https://skill-dna-2sqj.onrender.com';
  const [searchedUser, setSearchedUser] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';
const isLeaderboard = location.pathname === '/leaderboard';
const showSearchBar = !isHomePage && !isLeaderboard;

  const [searchTrigger, setSearchTrigger] = useState(0);
  const {
    isLoggedIn,
    profileData,
    pinnedRepos,
    loading,
    error,
    contributionData,
    activityMetrics,
    languageCounts
  } = UseGitprofileData(searchedUser, API_BASE, searchTrigger);

  const handleSearch = (name) => {
    setSearchedUser(name);
    setSearchTrigger((t) => t + 1);
    if (location.pathname !== '/results') {
      navigate('/results');
    }
  };

  return (
    <div className="App">

      {showSearchBar && (
        <SearchBar
          onSearch={handleSearch}
          authToken={isLoggedIn}
          apiBase={API_BASE}
        />
      )}

      <Routes>

        <Route
          path="/"
          element={
            <HomePage
              onSearch={handleSearch}
              isLoggedIn={isLoggedIn}
              apiBase={API_BASE}
            />
          }
        />

        <Route
          path="/leaderboard"
          element={
            <LeaderboardPage apiBase={API_BASE}  isLoggedIn={isLoggedIn}/>
          }

        />



        <Route
          path="/results"
          element={
            <DataPage
              searchedUser={searchedUser}
              onSearch={handleSearch}
              loading={loading}
              error={error}
              profileData={profileData}
              activityMetrics={activityMetrics}
              languageCounts={languageCounts}
              total={Object.values(languageCounts).reduce((s, n) => s + n, 0)}
              pinnedRepos={pinnedRepos}
              contributionData={contributionData}
            />
          }
        />

        <Route
          path="/u/:username"
          element={
            <ProfilePage
              apiBase={API_BASE}
            />
          }
        />

      </Routes>

    </div>
  );
}

export default App;
