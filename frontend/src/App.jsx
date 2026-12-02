import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import PageContainer from './components/layout/PageContainer';
import AiCopilot from './components/common/AiCopilot';

// Pages
import Dashboard from './pages/Dashboard';
import NlpPlayground from './pages/NlpPlayground';
import SkillDemand from './pages/SkillDemand';
import SkillGap from './pages/SkillGap';
import Salary from './pages/Salary';
import Location from './pages/Location';
import SkillCombinations from './pages/SkillCombinations';
import Trends from './pages/Trends';
import Recommendations from './pages/Recommendations';
import Methodology from './pages/Methodology';
import MySkillGap from './pages/MySkillGap';
import RoleExplorer from './pages/RoleExplorer';
import CurriculumCoverage from './pages/CurriculumCoverage';
import ModelEvaluation from './pages/ModelEvaluation';
import SkillNetwork from './pages/SkillNetwork';
import DataLimitations from './pages/DataLimitations';

const PAGE_TITLES = {
  '/':                    'Dashboard',
  '/nlp-extractor':       'NLP Skill Extractor',
  '/skill-demand':        'Skill Demand',
  '/skill-gap':           'Skill Gap',
  '/role-explorer':       'Role Explorer',
  '/my-skill-gap':        'My Skill Gap & Readiness',
  '/skill-combinations':  'Skill Combinations',
  '/skill-network':       'Skill Association Network',
  '/curriculum':          'Curriculum Coverage Audit',
  '/evaluation':          'Model Evaluation & Sensitivity',
  '/recommendations':     'Recommendations',
  '/methodology':         'Methodology',
  '/data-limitations':    'Data Limitations & Transparency',
  '/salary':              'Salary (Limitations)',
  '/location':            'Location (Limitations)',
  '/trends':              'Trends (Limitations)',
};

function AppShell() {
  // Default: Open on desktop (>768px), closed/drawer mode on mobile (<=768px)
  const [sidebarOpen, setSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth > 768;
    }
    return true;
  });

  const location = useLocation();
  const pageTitle = PAGE_TITLES[location.pathname] || 'IT Skill Market Intelligence';

  // Close slider window on navigation when on mobile screens (<=768px)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  // Keyboard shortcut listener: Esc closes sidebar, Ctrl+B / Cmd+B toggles
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  return (
    <div className={`app-shell ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onToggle={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="app-shell-content">
        <Header
          pageTitle={pageTitle}
          sidebarOpen={sidebarOpen}
          onMenuClick={() => setSidebarOpen((prev) => !prev)}
        />

        <PageContainer>
          <Routes>
            <Route path="/"                   element={<Dashboard />} />
            <Route path="/nlp-extractor"      element={<NlpPlayground />} />
            <Route path="/skill-demand"       element={<SkillDemand />} />
            <Route path="/skill-gap"          element={<SkillGap />} />
            <Route path="/role-explorer"      element={<RoleExplorer />} />
            <Route path="/my-skill-gap"       element={<MySkillGap />} />
            <Route path="/skill-combinations" element={<SkillCombinations />} />
            <Route path="/skill-network"      element={<SkillNetwork />} />
            <Route path="/curriculum"         element={<CurriculumCoverage />} />
            <Route path="/evaluation"         element={<ModelEvaluation />} />
            <Route path="/recommendations"    element={<Recommendations />} />
            <Route path="/methodology"        element={<Methodology />} />
            <Route path="/data-limitations"   element={<DataLimitations />} />
            <Route path="/salary"             element={<DataLimitations />} />
            <Route path="/location"           element={<DataLimitations />} />
            <Route path="/trends"             element={<DataLimitations />} />
            <Route path="*"                   element={
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--color-text-muted)' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>404</div>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Page not found</div>
                <a href="/" style={{ display: 'inline-block', marginTop: 16 }}>← Back to Dashboard</a>
              </div>
            } />
          </Routes>
        </PageContainer>
      </div>

      <AiCopilot />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
