const StatBar = () => {
    return <header className="bg-[#1a2e1a] border-b border-[#2d5a27] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
            <span className="text-[#a3e635] text-2xl">⚽</span>
            <span className="bebas text-2xl tracking-widest text-[#a3e635]">Football Manager</span>
            <span className="text-gray-400 text-sm ml-2 hidden sm:block">/ Plantilla</span>
        </div>
        <button
            className="flex items-center gap-2 bg-[#a3e635] hover:bg-[#bef264] text-[#111811] font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
        >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
            Registrar jugador
        </button>
    </header>
}

export default StatBar