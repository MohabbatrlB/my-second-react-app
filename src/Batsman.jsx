import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const [fours, setFours] = useState(0);


    const handleSingle = () => {
        const updateRuns = runs + 1;
        setRuns(updateRuns);
    }
    const handleFour = () => {
        const updateRuns = runs + 4;
        const updatedfours = fours + 1;
        setFours(updatedfours);
        setRuns(updateRuns);
    }
    const handleSix = () => {
        const updateRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(updateRuns);
    }

    return(
        <div>
            <h3> Player: Bangla Batsman </h3>
            <p><small>Six: {sixes} </small></p>
            <p><small>Four: {fours} </small></p>
            {
                runs > 50 &&  <p>Your Score: 50+</p>
                
            }
            {
                runs > 100 && <p>Waw! Your Score: 100+</p>
            }
            <h1>Score: {runs}  </h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )

}