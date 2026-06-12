const DeleteModal = () => {
    return <div id="deleteModal" className="hidden fixed inset-0 z-50 flex items-center justify-center modal-overlay">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="modal-box relative bg-[#1a2e1a] border border-red-800 rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6">
            <div className="flex items-center gap-3 mb-3">
                <span className="text-red-400 text-2xl">⚠️</span>
                <h2 className="bebas text-2xl text-red-400 tracking-widest">Eliminar jugador</h2>
            </div>
            <p className="text-gray-300 text-sm mb-6">¿Estás seguro de que quieres eliminar a <span id="deletePlayerName" className="text-white font-semibold"></span>? Esta acción no se puede deshacer.</p>
            <div className="flex justify-end gap-3">
                <button className="px-4 py-2 text-sm text-gray-300 hover:text-white border border-[#2d5a27] rounded-lg transition-colors">Cancelar</button>
                <button className="px-5 py-2 text-sm font-semibold bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors">Eliminar</button>
            </div>
        </div>
    </div>
}

export default DeleteModal