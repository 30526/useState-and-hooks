import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0)
    const [singles, setSingles] = useState(0)
    const [sixes, setSixes] = useState(0)
    const [fours, setFours] = useState(0)
    let [balls, setBalls] = useState(0)
    const handleSingle = () => {
        const updatedRuns = runs + 1
        const updatedSingle = singles + 1
        setSingles(updatedSingle)
        setRuns(updatedRuns)
    }
    const handleSix = () => {
        const updatedRuns = runs + 6
        const updatedSix = sixes + 1
        setSixes(updatedSix)
        setRuns(updatedRuns)
    }
    const handleFour = () => {
        const updatedRuns = runs + 4
        const updatedFours = fours + 1
        setFours(updatedFours)
        setRuns(updatedRuns)
    }

    const handleBalls = () => {

        const updatedBalls = balls >= 6 ? 1 : balls + 1
        setBalls(updatedBalls)
    }
    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Singles: {singles}</small></p>
            <p><small>Fours: {fours}</small></p>
            <p><small>Sixes: {sixes}</small></p>
            <h2>Balls: {balls}</h2>
            {
                runs > 50 && <p>You scored: 50</p>

            }
            {
                balls >= 6 && <p>Your over is finished</p>

            }
          
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
            <button onClick={handleBalls}>Ball</button>
        </div>
    )
}