import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import Layout from './components/Layout/Layout.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import SavedPage from './pages/SavedPage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import SectionPage from './pages/SectionPage.jsx';

// Collego ogni indirizzo alla sua pagina, dentro lo stesso Layout.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        // Se una pagina si blocca, testata e menu restano utilizzabili.
        errorElement: <ErrorPage />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/sezione/:sectionId', element: <SectionPage /> },
          { path: '/ricerca', element: <SearchPage /> },
          { path: '/salvati', element: <SavedPage /> },
          // Raccolgo qui tutti gli indirizzi che non esistono.
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
