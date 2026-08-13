import { useState } from 'react'
import './App.css'

import App1 from './apps/app1/App1.jsx'
import App2 from './apps/app2/App2.jsx'
import App3 from './apps/app3/App3.jsx'
import App4 from './apps/app4/App4.jsx'
import App5 from './apps/app5/App5.jsx'
import App6 from './apps/app6/App6.jsx'
import WeatherApp from './apps/weather-app/WeatherApp.jsx'
import RecipeApp from './apps/recipe-app/RecipeApp.jsx'

const apps = [
  { id: 'app1', name: 'Counter & Stopwatch', icon: '🔢', tag: 'useState · useEffect · useRef', component: App1 },
  { id: 'app2', name: 'Digital Clock', icon: '🕐', tag: 'useState · useEffect', component: App2 },
  { id: 'app3', name: 'To-Do List', icon: '✅', tag: 'useState · array methods', component: App3 },
  { id: 'app4', name: 'Notes App', icon: '📝', tag: 'useState · controlled inputs', component: App4 },
  { id: 'app5', name: 'Form Validation', icon: '📋', tag: 'useState · validation', component: App5 },
  { id: 'app6', name: 'Image Slider', icon: '🖼️', tag: 'useState · useEffect', component: App6 },
  { id: 'weather-app', name: 'Weather App', icon: '🌤️', tag: 'Live API · useState', component: WeatherApp },
  { id: 'food-recipe-app', name: 'Food Recipe App', icon: '🍔', tag: 'Search · filter · API', component: RecipeApp },
]

function App() {
  const [selectedAppId, setSelectedAppId] = useState(null)
  const selectedApp = apps.find((app) => app.id === selectedAppId)

  return (
    <div className="page">
      <div className="container">
        {!selectedApp && (
          <>
            <header className="app-header">
              <span className="header-eyebrow">React Hooks Project Pack</span>
              <h1>8 Apps. 3 Hooks. Endless Practice.</h1>
              <p>Click any card below to open that mini-app.</p>
            </header>

            <nav className="app-menu">
              {apps.map((app) => (
                <button
                  key={app.id}
                  className="app-menu-button"
                  disabled={!app.component}
                  onClick={() => setSelectedAppId(app.id)}
                >
                  <span className="menu-icon">{app.icon}</span>
                  <span className="menu-text">
                    <span className="menu-name">{app.name}</span>
                    <span className="menu-tag">{app.tag}</span>
                  </span>
                  {!app.component && <span className="badge">Coming soon</span>}
                </button>
              ))}
            </nav>
          </>
        )}

        {selectedApp && selectedApp.component && (
          <div className="app-view">
            <button className="back-button" onClick={() => setSelectedAppId(null)}>
              ← Back to menu
            </button>
            <selectedApp.component />
          </div>
        )}
      </div>
    </div>
  )
}

export default App