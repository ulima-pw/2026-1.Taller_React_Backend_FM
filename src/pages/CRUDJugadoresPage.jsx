import { useEffect } from "react"
import DeleteModal from "../components/DeleteModal"
import Filters from "../components/Filters"
import PlayerModal from "../components/PlayerModal"
import PlayerTable from "../components/PlayerTable"
import StatBar from "../components/StatBar"
import usePlayers from "../hooks/usePlayers"

const CRUDJugadoresPage = () => {
    const viewmodel = usePlayers()

    useEffect(() => {
        viewmodel.getPlayers()
    }, [])

    return <div className="bg-[#111811] text-gray-100 min-h-screen">
        <StatBar />
        <Filters />
        <PlayerTable players={ viewmodel.players }/>
        <PlayerModal visible={ false } addPlayer={ viewmodel.addPlayer } />
        <DeleteModal />
    </div>
}

export default CRUDJugadoresPage