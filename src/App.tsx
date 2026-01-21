import Home from "./components/Home"
import BlogPage from "./components/blog/BlogPage"
import CreateBlog from "./components/blog/CreateBlog"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      {
        index: true,
        element: <BlogPage />, 
      },
      {
        path: "create-blog",
        element: <CreateBlog />,
      },
    ],
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
