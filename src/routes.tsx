import {createBrowserRouter, Navigate} from 'react-router';
import {lazy} from 'react';
import withSuspense from './utils/withSuspense';
import ProtectedRoute from './utils/ProtectedRoute';
import NotFound from './components/common/NotFound';

/**
 * Route metadata interface for configuring route-level features
 *
 * Usage:
 * - Set `isSearchable: true` to enable global search on a route
 * - Provide `searchPlaceholder` to customize the search input placeholder
 *
 * Example:
 * {
 *   path: 'projects',
 *   Component: ProjectsList,
 *   handle: { isSearchable: true, searchPlaceholder: 'Search projects...' } as RouteMetadata
 * }
 *
 * In your component, use the `useSearchFilter` hook to automatically filter data:
 * const filteredData = useSearchFilter(data, ['name', 'email', 'nested.property']);
 */
export interface RouteMetadata {
  isSearchable?: boolean;
  searchPlaceholder?: string;
}

// Layout
const AppLayout = withSuspense(lazy(() => import('./components/layout/AppLayout')));

// Auth Pages
const LoginPage = withSuspense(lazy(() => import('./pages/auth/LoginPage')));

// Dashboard
const DashboardPage = withSuspense(lazy(() => import('./pages/dashboard/DashboardPage')));

// Common Pages
const ComingSoonPage = withSuspense(lazy(() => import('./components/common/ComingSoonPage')));
const ErrorPage = withSuspense(lazy(() => import('./components/common/ErrorPage')));

// Project Management
const ProjectsList = withSuspense(lazy(() => import('./pages/projects/ProjectsList')));
const AddProject = withSuspense(lazy(() => import('./pages/projects/AddProject')));
const EditProject = withSuspense(lazy(() => import('./pages/projects/EditProject')));

// Customer Management
const CustomersList = withSuspense(lazy(() => import('./pages/customers/CustomerList')));
const AddCustomer = withSuspense(lazy(() => import('./pages/customers/AddCustomer')));
const EditCustomer = withSuspense(lazy(() => import('./pages/customers/EditCustomer')));

// Email Templates
const EmailTemplateList = withSuspense(lazy(() => import('./pages/email-templates/EmailTemplateList')));
const AddEmailTemplate = withSuspense(lazy(() => import('./pages/email-templates/AddEmailTemplate')));
const EditEmailTemplate = withSuspense(lazy(() => import('./pages/email-templates/EditEmailTemplate')));
const EmailSubjectsPage = withSuspense(lazy(() => import('./pages/email-templates/EmailSubjectsPage')));
const EmailBodiesPage = withSuspense(lazy(() => import('./pages/email-templates/EmailBodiesPage')));

// Email Configuration
const EmailConfigurationList = withSuspense(lazy(() => import('./pages/email-configuration/EmailConfigurationList')));
const AddEmailConfiguration = withSuspense(lazy(() => import('./pages/email-configuration/AddEmailConfiguration')));
const EditEmailConfigurationPage = withSuspense(lazy(() => import('./pages/email-configuration/EditEmailConfiguration')));

// Email Markup Setup
const EmailMarkupList = withSuspense(lazy(() => import('./pages/email-markup-setup/EmailMarkupList')));
const AddEmailMarkup = withSuspense(lazy(() => import('./pages/email-markup-setup/AddEmailMarkup')));
const EditEmailMarkup = withSuspense(lazy(() => import('./pages/email-markup-setup/EditEmailMarkup')));

// Email Service Monitor
const EmailServiceMonitorPage = withSuspense(lazy(() => import('./pages/email-service-monitor/EmailServiceMonitorPage')));

// Profile
const ProfilePage = withSuspense(lazy(() => import('./pages/profile/ProfilePage')));

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  // Public routes
  {
    path: '/login',
    Component: LoginPage,
  },
  // Protected routes with AppLayout
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        path: 'dashboard',
        Component: DashboardPage,
      },
      // Project Management
      {
        path: 'projects',
        children: [
          {
            index: true,
            Component: ProjectsList,
            handle: {isSearchable: true, searchPlaceholder: 'Search projects...'} as RouteMetadata,
          },
          {
            path: 'add',
            Component: AddProject,
          },
          {
            path: 'edit/:id',
            Component: EditProject,
          },
        ],
      },
      // Customer Management
      {
        path: 'customers',
        children: [
          {
            index: true,
            Component: CustomersList,
            handle: {isSearchable: true, searchPlaceholder: 'Search customers...'} as RouteMetadata,
          },
          {
            path: 'add',
            Component: AddCustomer,
          },
          {
            path: 'edit/:id',
            Component: EditCustomer,
          },
        ],
      },
      // Email Templates
      {
        path: 'email-templates',
        children: [
          {
            index: true,
            Component: EmailTemplateList,
            handle: {isSearchable: true, searchPlaceholder: 'Search email templates...'} as RouteMetadata,
          },
          {
            path: 'add',
            Component: AddEmailTemplate,
          },
          {
            path: 'edit/:id',
            Component: EditEmailTemplate,
          },
          {
            path: 'subjects',
            Component: EmailSubjectsPage,
          },
          {
            path: 'bodies',
            Component: EmailBodiesPage,
          },
        ],
      },
      // Email Configuration
      {
        path: 'email-configuration',
        children: [
          {
            index: true,
            Component: EmailConfigurationList,
            handle: {isSearchable: true, searchPlaceholder: 'Search email configurations...'} as RouteMetadata,
          },
          {path: 'add', Component: AddEmailConfiguration},
          {
            path: 'edit/:id',
            Component: EditEmailConfigurationPage,
          },
        ],
      },
      // Email Markup Setup
      {
        path: 'email-markup-setup',
        children: [
          {
            index: true,
            Component: EmailMarkupList,
            handle: {isSearchable: true, searchPlaceholder: 'Search email markups...'} as RouteMetadata,
          },
          {
            path: 'add',
            Component: AddEmailMarkup,
          },
          {
            path: 'edit/:id',
            Component: EditEmailMarkup,
          },
        ],
      },
      // Email Service Monitor
      {
        path: 'email-service-monitor',
        Component: EmailServiceMonitorPage,
        handle: {isSearchable: true, searchPlaceholder: 'Search by email, subject, or error...'} as RouteMetadata,
      },
      // Settings
      {
        path: 'settings',
        children: [
          {
            index: true,
            Component: ComingSoonPage,
          },
          {
            path: 'profile',
            Component: ProfilePage,
          },
          {
            path: 'change-password',
            Component: ComingSoonPage,
          },
        ],
      },
    ],
  },
  // 404 routes
  {
    path: '/404',
    Component: NotFound,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);

export default routes;
