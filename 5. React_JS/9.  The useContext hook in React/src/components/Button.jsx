// rafce for below lines of Code
import Component1 from './Component1'
// import useContext then Enter for below line of Code
import { useContext } from 'react'
import { counterContext } from '../context/context'

const Button = () => {
    const value = useContext(counterContext)

    return (
        <div>
            <button onClick={() => value.setCount((count) => count + 1)}>
                <span>
                    <Component1 /> 
                </span>
                I am a button
            </button>
        </div>
    )
}

export default Button
