
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import CustomerDetailsPage from './features/customers/pages/CustomerDetailsPage'
import CustomerFormPage from './features/customers/pages/CustomerFormPage'
import CustomersPage from './features/customers/pages/CustomersPage'
import NotFoundPage from './pages/NotFoundPage'
import SectionPage from './pages/SectionPage'

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <SectionPage title="Dashboard" /> },
      { path: 'customer', element: <CustomersPage /> },
      { path: 'customers', element: <CustomersPage /> },
      { path: 'customers/new', element: <CustomerFormPage /> },
      { path: 'customers/:customerId', element: <CustomerDetailsPage /> },
      { path: 'customers/:customerId/edit', element: <CustomerFormPage /> },
      { path: 'orders', element: <SectionPage title="Orders" /> },
      { path: 'invoices', element: <SectionPage title="Invoices" /> },
      { path: 'analytics', element: <SectionPage title="Analytics" /> },
      { path: 'segments', element: <SectionPage title="Segments" /> },
      { path: 'feedback', element: <SectionPage title="Feedback" /> },
      { path: 'settings', element: <SectionPage title="Settings" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App