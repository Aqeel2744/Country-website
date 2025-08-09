
import './App.css'
import  { useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./pages/Home";
import About from "./pages/About";
import Country from "./pages/Country";
import Contact from "./pages/Contact";
import ErrorPage from './pages/ErrorPage';
import AppLayout from "./components/AppLayout";
import CountryDetails from './components/CountryDetails';

import AOS from 'aos';
import 'aos/dist/aos.css';


const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    // element:<ErrorPage/>,
    children:[
      {
    path: "/",
    element: <Home />,
  },
  {
    path: "about",
    element: <About />,
  },
  {
    path: "country",
    element: <Country />,
  },
  // dynamic route bcz : here
   {
    path: "country/:id", 
    element: <CountryDetails />,
  },
  {
    path: "contact",
    element: <Contact />,
  }
    ]
  }
  
])

function App() {

   useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
        <RouterProvider router={router} />

    </>
  )
}

export default App
