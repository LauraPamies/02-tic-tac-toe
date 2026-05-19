import { Square } from "./Square"
import { TURNS } from "../constants.js"
export const TurnIndicator = ({turn}) => {
    return (
        <>
            <Square isSelected={turn === TURNS.X}>
                {TURNS.X}
            </Square>
            <Square isSelected={turn === TURNS.O}>
                {TURNS.O}
            </Square>
        </>
    )
}