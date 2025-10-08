import React, {useState, useEffect, useRef} from 'react'

export const UseRefEx = () => {

    const [value, setValue] = useState(0)
    const counter = useRef(0)

    const inputElement = useRef()

    const btnClicked = () => {
        inputElement.current.value = "Kaushal"
        inputElement.current.style.color = "red"
        inputElement.current.style.background = "yellow"
        console.log(inputElement)
    }

    useEffect(() => {
        counter.current += 1
    })

    return (
        <>
            <h1>useRef() hook</h1>
            <h3>The useRef() hook avoid re-renders when the it's value is updated and with this hook we can also access the DOM elements.</h3>
            <button onClick={() => setValue(prev => prev + 1)}>Increment</button>
            <h1>Value: {value}</h1>
            <button onClick={() => setValue(prev => prev - 1)}>Decrement</button>
            <h2>Page rendered {counter.current} times.</h2>
            <br />
            <input ref={inputElement}/>
            <button onClick={btnClicked}>Click here.</button>
        </>
    )
}
