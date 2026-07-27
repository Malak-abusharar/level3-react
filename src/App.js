import Home from "./Pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Basic from './Pages/Basic';
import Framework from "./Pages/Frameworks";
import Tips from "./Pages/Tips";
import {useContext } from "react";
import Data from "./context/Data";
import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";
import Error404 from "./Pages/Error404";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404/>,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Framework",
    element: <Framework />,
  },
  {
    path: "/Tips",
    element: <Tips/>,
  },
    {
    path: "/signup",
    element: <SignUp/>,
  },
    {
    path: "/signin",
    element: <SignIn/>,
  },
  {
    path: "*",
    element: <Error404/>,
  },
]);
function App() {
    const {theme} = useContext(Data);
console.log(theme)
  return (
<div className={`${theme}`}>
    <RouterProvider router={router} />
</div>
  
  );
}

export default App;