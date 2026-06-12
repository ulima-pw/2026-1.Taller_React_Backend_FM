const Filters = () => {
    return <div className="bg-[#152615] border-b border-[#2d5a27] px-6 py-3 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[180px]">
            <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" /></svg>
            <input id="searchInput" type="text" placeholder="Buscar jugador…"
                className="w-full bg-[#1a2e1a] border border-[#2d5a27] text-sm text-gray-100 pl-9 pr-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635] placeholder-gray-500" />
        </div>
        <select id="posFilter"
            className="bg-[#1a2e1a] border border-[#2d5a27] text-sm text-gray-100 px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635]">
            <option value="">Todas las posiciones</option>
            <option>Arquero</option>
            <option>Defensa</option>
            <option>Mediocampista</option>
            <option>Delantero</option>
        </select>
        <span id="playerCount" className="text-xs text-gray-400 ml-auto"></span>
    </div>
}

export default Filters