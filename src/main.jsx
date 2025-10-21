import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DefinitionsList from './components/Definitions'

const definitions = [
    { dt: 'one', dd: 'two', id: 1 },
    { dt: 'another term', dd: 'another description', id: 2 },
];


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <DefinitionsList data={definitions} />
  </StrictMode>
)
