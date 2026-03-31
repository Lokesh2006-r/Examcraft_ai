import React, { useState, useEffect } from "react";
import { Sparkles, FileQuestion, BookOpenCheck, LineChart, ArrowLeft, Sun, Moon } from "lucide-react";
import QuestionGenerator from "./components/QuestionGenerator";
import AnswerGenerator from "./components/AnswerGenerator";
import AnswerEvaluator from "./components/AnswerEvaluator";
import "./index.css";

export default function App() {
  const [currentView, setCurrentView] = useState("dashboard");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  const renderView = () => {
    switch (currentView) {
      case "question-gen":
        return <QuestionGenerator />;
      case "answer-gen":
        return <AnswerGenerator />;
      case "evaluator":
        return <AnswerEvaluator />;
      default:
        return (
          <div className="dashboard">
            <header className="dash-header">
              <div className="badge">Professional Tool</div>
              <h1>Craft better exams with <span className="text-gradient">precision</span>.</h1>
              <p>ExamCraft AI helps educators generate high-quality assessments and evaluate student performance using advanced analytical models.</p>
            </header>

            <div className="card-grid" id="features">
              <div className="dash-card card-primary" onClick={() => setCurrentView("question-gen")}>
                <div className="card-content">
                  <div className="card-icon"><FileQuestion size={32} /></div>
                  <h3>Question Generator</h3>
                  <p>Upload a syllabus or raw notes to generate structured questions in seconds.</p>
                </div>
                <span className="card-link">Start Building →</span>
              </div>

              <div className="dash-card card-secondary" onClick={() => setCurrentView("answer-gen")}>
                <div className="card-content">
                  <div className="card-icon"><BookOpenCheck size={32} /></div>
                  <h3>Answer Engine</h3>
                  <p>Generate precise, length-controlled marking schemes for any question.</p>
                </div>
                <span className="card-link">Generate →</span>
              </div>

              <div className="dash-card card-tertiary" onClick={() => setCurrentView("evaluator")}>
                <div className="card-content">
                  <div className="card-icon"><LineChart size={32} /></div>
                  <h3>Script Evaluator</h3>
                  <p>Automated grading for student scripts with detailed feedback and scoring.</p>
                </div>
                <span className="card-link">Evaluate →</span>
              </div>
            </div>

            <section className="dashboard-section" id="system-status">
              <h2 className="section-title">System Status</h2>
              <div className="status-grid">
                <div className="status-item">
                  <div className="status-info">
                    <span className="status-label">LLM Reasoning Engine</span>
                    <span className="status-val text-green">Online</span>
                  </div>
                  <div className="status-bar"><div className="status-fill green"></div></div>
                </div>
                <div className="status-item">
                  <div className="status-info">
                    <span className="status-label">PDF Extraction Engine</span>
                    <span className="status-val text-green">Online</span>
                  </div>
                  <div className="status-bar"><div className="status-fill green"></div></div>
                </div>
                <div className="status-item">
                  <div className="status-info">
                    <span className="status-label">AI Inference Pipeline</span>
                    <span className="status-val text-yellow">Operational (92ms)</span>
                  </div>
                  <div className="status-bar"><div className="status-fill yellow"></div></div>
                </div>
              </div>
            </section>

            <section className="stats-section">
              <div className="stat-item">
                <h4>99%</h4>
                <p>Uptime & Reliability</p>
              </div>
              <div className="stat-item">
                <h4>PDF</h4>
                <p>Native Processing</p>
              </div>
              <div className="stat-item">
                <h4>24/7</h4>
                <p>AI Availability</p>
              </div>
            </section>
          </div>
        );
    }
  };

  const scrollTo = (id) => {
    if (currentView !== "dashboard") {
      setCurrentView("dashboard");
      // Wait for re-render
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand" onClick={() => setCurrentView("dashboard")}>
          <div className="brand-dot"></div>
          <span>ExamCraft</span>
        </div>
        
        <div className="nav-actions">
          {currentView !== "dashboard" ? (
            <button className="back-btn" onClick={() => setCurrentView("dashboard")}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div className="nav-links">
              <span className="nav-link" onClick={() => scrollTo('features')}>Features</span>
              <span className="nav-link" onClick={() => scrollTo('system-status')}>System Status</span>
            </div>
          )}
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </nav>

      <main className="main-content">
        {renderView()}
      </main>

      <footer className="footer">
        <p>ExamCraft Platform &copy; 2026. Built for Academic Excellence.</p>
      </footer>
    </div>
  );
}