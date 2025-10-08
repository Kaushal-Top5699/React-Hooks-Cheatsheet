import React, {useState, useEffect} from 'react'

export const UseEffectEx = () => {

    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("Called!")
        setTimeout(() => {
            setCount(prev => prev + 1)
        }, 2000)
    }, [])

    return (
        <>
            <h1>Count: {count}</h1>
        </>
    )
}
