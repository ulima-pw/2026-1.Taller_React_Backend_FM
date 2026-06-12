import DeleteModal from "../components/DeleteModal"
import Filters from "../components/Filters"
import PlayerModal from "../components/PlayerModal"
import PlayerTable from "../components/PlayerTable"
import StatBar from "../components/StatBar"

const CRUDJugadoresPage = () => {
    return <div className="bg-[#111811] text-gray-100 min-h-screen">
        <StatBar />
        <Filters />
        <PlayerTable />
        <PlayerModal />
        <DeleteModal />
    </div>
}

export default CRUDJugadoresPage