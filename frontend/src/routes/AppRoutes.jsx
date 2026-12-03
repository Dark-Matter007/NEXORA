
import {
  Routes,
  Route,
  Navigate,
  Link,
} from 'react-router-dom'

import { ArrowLeft, Compass } from 'lucide-react'

import AppLayout from '../layouts/AppLayout'

import WorkspacePage from '../modules/workspace/WorkspacePage'
import SocialPage from '../modules/social/SocialPage'
import CommunicationPage from '../modules/communication/CommunicationPage'
import CommunityPage from '../modules/community/CommunityPage'
import GamingPage from '../modules/gaming/GamingPage'
import MusicPage from '../modules/music/MusicPage'
import CreatorPage from '../modules/creator/CreatorPage'
import DeveloperPage from '../modules/developer/DeveloperPage'
import ProductivityPage from '../modules/productivity/ProductivityPage'
import LearningPage from '../modules/learning/LearningPage'
import AIPage from '../modules/ai/AIPage'
import FilesPage from '../modules/files/FilesPage'
import KnowledgePage from '../modules/knowledge/KnowledgePage'
import EventsPage from '../modules/events/EventsPage'

function NotFoundPage() {
  return (
    <div className="nexora-not-found">
      <Compass size={64} />

      <div className="nexora-eyebrow">
        ERROR 404
      </div>

      <h1>Lost in the ecosystem?</h1>

      <p>
        The page you are looking for does not exist.
      </p>

      <Link
        to="/workspace"
        className="nexora-primary-button"
      >
        <ArrowLeft size={18} />

        Return to workspace
      </Link>
    </div>
  )
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          index
          element={
            <Navigate to="/workspace" replace />
          }
        />

        <Route
          path="workspace"
          element={<WorkspacePage />}
        />

        <Route
          path="social"
          element={<SocialPage />}
        />

        <Route
          path="communication"
          element={<CommunicationPage />}
        />

        <Route
          path="community"
          element={<CommunityPage />}
        />

        <Route
          path="gaming"
          element={<GamingPage />}
        />

        <Route
          path="music"
          element={<MusicPage />}
        />

        <Route
          path="creator"
          element={<CreatorPage />}
        />

        <Route
          path="developer"
          element={<DeveloperPage />}
        />

        <Route
          path="productivity"
          element={<ProductivityPage />}
        />

        <Route
          path="learning"
          element={<LearningPage />}
        />

        <Route
          path="ai"
          element={<AIPage />}
        />

        <Route
          path="files"
          element={<FilesPage />}
        />

        <Route
          path="knowledge"
          element={<KnowledgePage />}
        />

        <Route
          path="events"
          element={<EventsPage />}
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Route>
    </Routes>
  )
}
