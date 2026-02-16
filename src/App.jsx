// Main App Component
// Day 6 Practice - Lists and Component Reuse

import Navbar from './components/Navbar';
import JobList from './components/JobList';
import jobsData from './data/jobsData';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      
      <main className="main-content">
        <div className="hero-section">
          <h1>Find Your Dream Job in Kerala</h1>
          <p>Explore opportunities from top companies across Kerala</p>
        </div>

        <JobList jobs={jobsData} />
      </main>

      <footer className="footer">
        <p>Made by Sreejith Sreekumar - Day 6 Practice</p>
        <p>React Internship - Lists & Component Reuse</p>
      </footer>
    </div>
  );
}

export default App;
