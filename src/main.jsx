import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>   {/*strict mode is a special component provided by react which provides some additional checks and warnings when developing our app*/}
    <App />
  </StrictMode>,
)
