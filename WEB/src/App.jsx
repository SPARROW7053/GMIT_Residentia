import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { AuthProvider } from './auth/useAuth.jsx';
import { ToastProvider } from './components/ui/Toast';
import { RequireAuth, RequireRole, RedirectIfAuthed } from './routes/guards';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import Login          from './auth/Login';
import Signup         from './auth/Signup';
import Home           from './student/Home';
import Listings       from './student/Listings';
import PropertyDetail from './student/PropertyDetail';
import Step1Details   from './student/BookingWizard/Step1Details';
import Step2Review    from './student/BookingWizard/Step2Review';
import Step3Payment   from './student/BookingWizard/Step3Payment';
import MyBookings     from './student/MyBookings';
import Dashboard      from './owner/Dashboard';
import InventoryManager from './owner/InventoryManager';
import MessMenuEditor from './owner/MessMenuEditor';
import ResidentDirectory from './admin/ResidentDirectory';

// ── Shell with Navbar + Footer ────────────────────────────────────────────────
function AppShell() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

// ── Router definition ─────────────────────────────────────────────────────────
const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      // Public routes
      { path: '/',              element: <Home /> },
      { path: '/listings',      element: <Listings /> },
      { path: '/properties/:id', element: <PropertyDetail /> },

      // Auth routes (redirect if already logged in)
      {
        element: <RedirectIfAuthed />,
        children: [
          { path: '/login',  element: <Login /> },
          { path: '/signup', element: <Signup /> },
        ],
      },

      // Student routes (must be logged in)
      {
        element: <RequireAuth />,
        children: [
          { path: '/my-bookings',               element: <MyBookings /> },
          { path: '/book/:propertyId/step1',    element: <Step1Details /> },
          { path: '/book/:propertyId/step2',    element: <Step2Review /> },
          { path: '/book/:propertyId/step3',    element: <Step3Payment /> },
        ],
      },

      // Owner routes (must be logged in + role=owner)
      {
        element: <RequireAuth />,
        children: [
          {
            element: <RequireRole role={['owner', 'admin']} />,
            children: [
              { path: '/owner/dashboard',  element: <Dashboard /> },
              { path: '/owner/inventory',  element: <InventoryManager /> },
              { path: '/owner/mess-menu',  element: <MessMenuEditor /> },
            ],
          },
        ],
      },

      // Admin routes
      {
        element: <RequireAuth />,
        children: [
          {
            element: <RequireRole role="admin" />,
            children: [
              { path: '/admin/residents', element: <ResidentDirectory /> },
            ],
          },
        ],
      },

      // 404
      {
        path: '*',
        element: (
          <div className="max-w-2xl mx-auto px-4 py-32 text-center">
            <div className="text-7xl mb-5">🗺️</div>
            <h1 className="text-3xl font-bold text-neutral-900 mb-3">Page not found</h1>
            <p className="text-neutral-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
            <a href="/" className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors">
              ← Back to home
            </a>
          </div>
        ),
      },
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </AuthProvider>
  );
}
