import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/tokens.css'
import './styles/site.css'
import './styles/launch.css'
import './styles/brand.css'

const storedTheme = localStorage.getItem('ons-theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
const initialTheme =
  storedTheme === 'light' || storedTheme === 'dark'
    ? storedTheme
    : prefersDark
      ? 'dark'
      : 'light'

document.documentElement.dataset.theme = initialTheme
// The header is always night navy, so the browser bar matches it in both themes.
document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#070e1a')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
