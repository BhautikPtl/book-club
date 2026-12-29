import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Bookshelf from './pages/Bookshelf.jsx'
import BookNotes from './pages/BookNotes.jsx'
import GroupDiscussion from './pages/GroupDiscussion.jsx'
import AddBook from './pages/AddBook.jsx'
import ReadingClubs from './pages/ReadingClubs.jsx'
import ReadingProgress from './pages/ReadingProgress.jsx'
import Reminders from './pages/Reminders.jsx'
import Notifications from './pages/Notifications.jsx'
import WeeklyReport from './pages/WeeklyReport.jsx'
import ProfileSettings from './pages/ProfileSettings.jsx'
import UploadProfilePicture from './pages/UploadProfilePicture.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegistrationPage from './pages/RegistrationPage.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/books" element={<Bookshelf />} />
          <Route path="/notes" element={<BookNotes />} />
          <Route path="/discussion" element={<GroupDiscussion />} />
          <Route path="/books/new" element={<AddBook />} />
          <Route path="/clubs" element={<ReadingClubs />} />
          <Route path="/progress" element={<ReadingProgress />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/report" element={<WeeklyReport />} />
          <Route path="/settings" element={<ProfileSettings />} />
          <Route path="/profile/photo" element={<UploadProfilePicture />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App