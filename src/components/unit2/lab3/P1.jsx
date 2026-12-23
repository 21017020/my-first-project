import useToggle from '../../../hooks/useToggle';

function P1() {
    const [isVisible, toggleIsVisible] = useToggle(false);

    return (
        <div>
            <h2>Custom hook - useToggle</h2>

            <button onClick={toggleIsVisible}>
                {isVisible ? "Hide Panel" : "Show Panel"}
            </button>

            {isVisible && (
                <div>
                    <h2>Panel Content</h2>
                </div>
            )}
        </div>
    );
}  

export default P1;
