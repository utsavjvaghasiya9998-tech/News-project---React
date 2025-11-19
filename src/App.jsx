
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './App.css'
import { AppLayout } from './components/AppLayout';
import { Contact } from './pages/Contact';
import { About } from './pages/About';
import { ErrorPage } from './components/Error';
import { Categories } from './pages/Categories';
import { Index } from './pages/Index';
import { Sport } from './components/Sport';
import { Details } from './components/Details';
import { Writer } from './components/Writer';
import { Marked } from './components/Marked';
import { Edit } from './components/Edit';
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Index />
        },
        {
          path: "/sport",
          element: <Sport />
        },
        {
          path: "/Featured",
          element: <Details />
        },
        {
          path: "/categories",
          element: <Categories />
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/writer",
          element: <Writer />
        },
        {
          path: "/Profile",
          element: <Marked />
        },
        {
          path: "/Profile Edit",
          element:<Edit/>
        }
      ]
    }
  ]
)
function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
