import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify'
import { ExpensesProvider } from './contexts/Expenses/ExpensesProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ExpensesProvider>
      <App />
    </ExpensesProvider>
    <ToastContainer
      position="top-center"
      autoClose={2000}
      hideProgressBar={true}
      newestOnTop={false}
      closeOnClick={false}
      rtl={false}
      draggable
      pauseOnHover
      theme="dark"
    />
  </StrictMode>,
)
