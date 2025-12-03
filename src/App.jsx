import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, FileQuestion, BarChart3 } from 'lucide-react'
import HomePage from './pages/Home'
import StudyPage from './pages/Study'
import ProblemSolvingPage from './pages/ProblemSolving'
import LearningReportPage from './pages/LearningReport'

function App() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: '홈', icon: Home },
    { path: '/study', label: '학습하기', icon: BookOpen },
    { path: '/problems', label: '문제풀이', icon: FileQuestion },
    { path: '/report', label: '학습결과서', icon: BarChart3 },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-slate-800 shadow-lg border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-8 h-8 text-primary-600" />
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
                사회과목 학습 앱
              </h1>
            </div>

            <div className="flex space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${isActive
                        ? 'bg-primary-500 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium hidden sm:inline">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/study" element={<StudyPage />} />
          <Route path="/problems" element={<ProblemSolvingPage />} />
          <Route path="/report" element={<LearningReportPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-500 dark:text-slate-400 text-sm">
            중학교 1학년 ~ 고등학교 3학년 사회과목 내신 대비 학습 플랫폼
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
