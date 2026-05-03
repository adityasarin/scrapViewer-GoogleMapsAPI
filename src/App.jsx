import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import ImportPage from './pages/ImportPage'
import ListPage from './pages/ListPage'
import DetailPage from './pages/DetailPage'
import useBusinessStore from './store/useBusinessStore'

function RedirectIfLoaded({ children }) {
  const count = useBusinessStore((s) => s.businesses.length)
  if (count > 0) return <Navigate to="/list" replace />
  return children
}

export default function App() {
  return (
    <HashRouter>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={
              <RedirectIfLoaded>
                <ImportPage />
              </RedirectIfLoaded>
            }
          />
          <Route path="/list" element={<ListPage />} />
          <Route path="/business/:uid" element={<DetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </HashRouter>
  )
}
