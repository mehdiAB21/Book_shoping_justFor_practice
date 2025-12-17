import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { store } from './store/store.js'
import MainLayout from './layout/mainLayout.jsx' 
import App from './App.jsx'
import './index.css'
import ErrorPage from './components/404Page.jsx'
import SingleProductPage from './components/SingleProductPage.jsx'
import CartPage from './components/CartPage.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <App />
      },
      {
        path:"/productpage/:bookId",
        element: <SingleProductPage />
      },
      {
        path:"/cartpage",
        element: <CartPage />
      }
    ]
  }
])



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>
  </StrictMode>
)
