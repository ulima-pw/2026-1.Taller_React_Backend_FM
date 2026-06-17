import { useState } from "react"
import playerService from "../services/playerService"

const usePlayers = () => {
    const [players, setPlayers] = useState([])

    const getPlayers = async () => {
        const service = playerService() 
        const data = await service.getPlayers()
        setPlayers(data)
    }

    const addPlayer = async (player) => {
        const service = playerService() 
        const data = await service.addPlayer(player)
        if (data.error) {
            console.error("Error: ", data.error)
        }
    }

    return {
        players,
        getPlayers,
        addPlayer
    }
}

export default usePlayers