import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {jsx as _jsx} from "react/jsx-runtime.js"
import App from './App.jsx'

function MyApp(){
    return(
        <div>
            <h1>Custom App !</h1>
        </div>
    )
}

// const ReactElement = {
//     type : 'a',
//     props : {
//         href : 'https://www,google.com',
//         target : '_blank'
//     },
//     children : 'Click me to visit google'
// }  // It is aobject

const anotherElement = (
    <a href="https://google.com" target= '_blank'>Visit Google</a>
)

const anotheruser = "chai aur react"

const reactElement = React.createElement(
    'a',
    {href : 'https://google.com',
    target: '_blank'},
    'click me to visit google',
    anotherElement,
    anotheruser       //comedy I added both
)




createRoot(document.getElementById('root')).render(
    

    // <App />
    // <Myapp />
    // ReactElement
    // anotherElement
    reactElement
 
)

