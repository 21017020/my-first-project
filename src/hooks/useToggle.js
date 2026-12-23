import { useState } from "react";

//custom hook

function useToggle(initialValue = false) 
{
    const [Value, setValue] = useState(initialValue);
    
    const toggle = () => {
        setValue((prevValue) => !prevValue);
    };

    return [Value, toggle];

}

export default useToggle;