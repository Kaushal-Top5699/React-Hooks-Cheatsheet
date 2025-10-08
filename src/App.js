import React from 'react'
import ReactDOM from 'react-dom/client'
import { UseEffectEx } from './components/UseEffectEx'
import { UseRefEx } from './components/UseRefEx'

const App = () => {
    return (
        <div className='app-container'>
            <UseRefEx />
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />)