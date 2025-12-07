import { createBrowserRouter, RouterProvider } from 'react-router';
import { Suspense } from 'react'; // ADD THIS
import LandingPage from './routes/home';
import Login from './routes/login';
import Signup from './routes/signup';
import ForYouPage from './routes/ForYouPage';
import EventsPage from './routes/EventsPage';
import ClubsPage from './routes/ClubsPage';
import HelpPage from './routes/HelpPage';
import FriendPage from './routes/FriendPage';
import './i18n'; // ADD THIS - IMPORT i18n

const router = createBrowserRouter([
  { 
    path: "/", 
    element: <LandingPage /> 
  },
  { 
    path: "/login", 
    element: <Login /> 
  },
  { 
    path: "/signup", 
    element: <Signup /> 
  },
  { 
    path: "/foryou", 
    element: <ForYouPage /> 
  },
  { 
    path: "/events", 
    element: <EventsPage /> 
  },
  { 
    path: "/clubs", 
    element: <ClubsPage /> 
  },
  { 
    path: "/help", 
    element: <HelpPage /> 
  },
  { 
    path: "/friend", 
    element: <FriendPage /> 
  },
]);

function App() {
  return (
    <Suspense fallback={<div>Loading app...</div>}> {/* WRAP WITH SUSPENSE */}
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;