import useKeyPress from "../../hooks/useKeyPress";

function Demo8() {
    const spaceDown = useKeyPress(" ");
    const enterDown = useKeyPress("Enter");
    return (
        <div>
            <h3 style={{ color: spaceDown ? "pink" : "blue" }}>
                space is {spaceDown ? "down" : "up"}
            </h3>
            <h3 style={{ color: enterDown ? "pink" : "blue" }}>
                enter is {enterDown ? "down" : "up"}
            </h3>
        </div>
    );
}   

export default Demo8;