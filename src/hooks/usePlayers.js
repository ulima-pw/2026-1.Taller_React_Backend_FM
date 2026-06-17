import { useState } from "react"
import playerService from "../services/playerService"

const usePlayers = () => {
    const [players, setPlayers] = useState([])

    const getPlayers = async () => {
        const service = playerService() 
        const data = await service.getPlayers()
        setPlayers(data)
    }

    return {
        players,
        getPlayers
    }
}

export default usePlayers