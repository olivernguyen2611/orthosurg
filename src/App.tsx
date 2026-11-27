import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { Layout } from './app/Layout'
import CasesPage from './features/cases/CasesPage'
import LearnPage from './features/learn/LearnPage'
import LookupPage from './features/lookup/LookupPage'
import ReviewPage from './features/review/ReviewPage'
import WorkbenchPage from './features/workbench3d/WorkbenchPage'
import { SettingsProvider } from './lib/settings/SettingsContext'

export default function App() {
  return (
    <SettingsProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/learn" replace />} />
            <Route path="learn" element={<LearnPage />} />
            <Route path="cases" element={<CasesPage />} />
            <Route path="workbench" element={<WorkbenchPage />} />
            <Route path="review" element={<ReviewPage />} />
            <Route path="lookup" element={<LookupPage />} />
            <Route path="*" element={<Navigate to="/learn" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </SettingsProvider>
  )
}
