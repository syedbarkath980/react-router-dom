import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Contact from "./components/Contact";
import Dashboard from "./components/Dashboard";

const App = () => {
  {
    /*Telling what should be fixed and what should be dynamic, here Navbar wont reload again and again and wont change when other component changes */
  }
  const Layout = () => {
    return (
      <>
        <Navbar />
        <Outlet />
      </>
    );
  };

  {
    /* Configuration For Routing */
  }
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
      ],
    },
  ]);
  {
    /* The above Layout was for nested routing */
  }

  return (
    <div>
      {/*Activator for the routing configuration, without this routing wont work*/}
      <RouterProvider router={router} />
    </div>
  );
};

let container = document.getElementById("root");
let root = ReactDOM.createRoot(container);

root.render(<App />);
