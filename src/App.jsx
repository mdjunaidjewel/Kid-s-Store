import {  createBrowserRouter, RouterProvider } from "react-router";
import Navbar from "./Components/Navabar/Navbar";
import Footer from "./Components/Footer/Footer";
import Home from "./Pages/Home/Home";
import Signup from "./Pages/Singup/Singup";
import Login from "./Pages/Login/Login";
import Dashboard from "./Pages/Dashbord/Dashbord";
import PrivateRoute from "./Components/PrivateRoutes/PrivateRoute";
import ToyDetails from "./Pages/ToyDetails/ToyDetails";
import NotFound from "./Pages/NotFound/NotFound";
import ForgotPassword from "./Pages/ForgotPassword/ForgotPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
        <Footer />
      </>
    ),
  },
  {
    path: "/signup",
    element: (
      <>
        <Navbar />
        <Signup />
        <Footer />
      </>
    ),
  },
  {
    path: "/login",
    element: (
      <>
        <Navbar />
        <Login />
        <Footer />
      </>
    ),
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Navbar />
        <Dashboard />
        <Footer />
      </PrivateRoute>
    ),
  },
  {
    path: "/details/:id",
    loader: ()=> fetch('/ToyData.json'),
    element: (
      <PrivateRoute>
        <Navbar />
        <ToyDetails />
        <Footer />
      </PrivateRoute>
    ),
  },
  {
    path: "*",
    element: <NotFound />,
  },
  {
    path:"/forgot-password",
    element:<ForgotPassword></ForgotPassword>

  }
]);
function App() {
  return <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />;
}

export default App;

