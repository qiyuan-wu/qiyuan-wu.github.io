import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './pages/Home.jsx'
import Games from './pages/Games.jsx'
import Soccer from './pages/Soccer.jsx'
import Albums from './pages/Albums.jsx'
import Tree from './pages/Tree.jsx'
import Projects from './pages/Projects.jsx'
import Interests from './pages/Interests.jsx'
import Guwen from './pages/Guwen.jsx'
import Courses from './pages/Courses.jsx'
import YearPlan from './pages/YearPlan.jsx'
import CoreCourses from './pages/CoreCourses.jsx'
import Reading from './pages/Reading.jsx'
import Topic from './pages/Topic.jsx'
import Colleges from './pages/Colleges.jsx'
import Admin from './pages/Admin.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.css'

// The blog brings Markdown and KaTeX along; load it only when someone opens it.
const Blog = lazy(() => import('./pages/Blog.jsx'))
const Post = lazy(() => import('./pages/Post.jsx'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="interests" element={<Interests />} />
        <Route path="blog" element={<Suspense><Blog /></Suspense>} />
        <Route path="blog/:slug" element={<Suspense><Post /></Suspense>} />
        <Route path="games" element={<Games />} />
        <Route path="soccer" element={<Soccer />} />
        <Route path="albums" element={<Albums />} />
        <Route path="tree" element={<Tree />} />
        <Route path="tree/:id" element={<Tree />} />
        <Route path="projects" element={<Projects />} />
        <Route path="guwen" element={<Guwen />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/plan" element={<YearPlan />} />
        <Route path="courses/core" element={<CoreCourses />} />
        <Route path="reading" element={<Reading />} />
        <Route path="reading/:slug" element={<Topic />} />
        <Route path="colleges" element={<Colleges />} />
        <Route path="cv" element={<Navigate to="/" replace />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
