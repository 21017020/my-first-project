import {useState} from 'react';

export default function P1() 
{
    const [count,setCount] = useState(0);
    
    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const reset =()=>{
        setCount(0);
    };

    return(
        <>
            <h2>Counter app</h2>
            <h3>Count : {count} </h3>

            <button onClick={increment}>
                Increment
            </button>
            <button onClick={decrement}>
                Decrement
            </button>
             <button onClick={reset}>
                Reset
            </button>

        </>
    )
}
