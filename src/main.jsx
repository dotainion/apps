import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Apps } from './Apps.jsx'

import './theme/index.css'
import './theme/App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Apps />
  </StrictMode>,
)
