import { StrictMode } from "react";
import { createRoot } from 'react-dom/client'
import App from './my projec/App'
 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>
)