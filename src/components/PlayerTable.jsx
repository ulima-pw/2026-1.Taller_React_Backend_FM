import PlayerRow from "./PlayerRow"

const PlayerTable = () => {
    return <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[900px]">
            <thead>
                <tr className="bg-[#1a2e1a] text-[#a3e635] text-xs uppercase tracking-widest">
                    <th className="px-4 py-3 text-left font-semibold">Jugador</th>
                    <th className="px-3 py-3 text-center font-semibold">Pos</th>
                    <th className="px-3 py-3 text-center font-semibold">Edad</th>
                    <th className="px-3 py-3 text-center font-semibold">Nac</th>
                    <th className="px-3 py-3 text-center font-semibold">Alt</th>
                    <th className="px-3 py-3 text-center font-semibold">Peso</th>
                    <th className="px-3 py-3 text-center font-semibold w-28">PAC</th>
                    <th className="px-3 py-3 text-center font-semibold w-28">TEC</th>
                    <th className="px-3 py-3 text-center font-semibold w-28">DRI</th>
                    <th className="px-3 py-3 text-center font-semibold w-28">FIN</th>
                    <th className="px-3 py-3 text-center font-semibold w-28">PAS</th>
                    <th className="px-3 py-3 text-center font-semibold">Acciones</th>
                </tr>
            </thead>
            <tbody id="tableBody" className="divide-y divide-[#1e3b1e]">
                <PlayerRow player={ { id: 1, name: "Emiliano Martínez", age: 31, nat: "ARG", position: "Arquero", height: 195, weight: 87, pac: 9,  tec: 11, dri: 7,  fin: 6,  pas: 12 } }
                    key={"1"} />
            </tbody>
        </table>

        { /*
        <div id="emptyState" className="flex-col items-center justify-center py-20 text-center">
            <span className="text-5xl mb-4">🏟️</span>
            <p className="text-gray-400 text-sm">No hay jugadores. <button className="text-[#a3e635] underline underline-offset-2">Registra el primero.</button></p>
        </div>
        */}
    </div>
}

export default PlayerTable