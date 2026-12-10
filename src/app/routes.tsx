import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import CustomerDetailsPage from '../features/customers/pages/CustomerDetailsPage'
import CustomerFormPage from '../features/customers/pages/CustomerFormPage'
import CustomersPage from '../features/customers/pages/CustomersPage'
import NotFoundPage from '../pages/NotFoundPage'
import SectionPage from '../pages/SectionPage'
import { routePaths } from '../constants/routePaths'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: routePaths.dashboard, element: <SectionPage title="Dashboard" /> },
      { path: routePaths.customers, element: <CustomersPage /> },
      { path: routePaths.customersAlias, element: <CustomersPage /> },
      { path: routePaths.newCustomer, element: <CustomerFormPage /> },
      { path: routePaths.customerDetails, element: <CustomerDetailsPage /> },
      { path: routePaths.editCustomer, element: <CustomerFormPage /> },
      { path: routePaths.orders, element: <SectionPage title="Orders" /> },
      { path: routePaths.invoices, element: <SectionPage title="Invoices" /> },
      { path: routePaths.analytics, element: <SectionPage title="Analytics" /> },
      { path: routePaths.segments, element: <SectionPage title="Segments" /> },
      { path: routePaths.feedback, element: <SectionPage title="Feedback" /> },
      { path: routePaths.profile, element: <SectionPage title="Profile" /> },
      { path: routePaths.settings, element: <SectionPage title="Settings" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
