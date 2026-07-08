import { useState } from "react";

const STATS = [
    { key: 'pac', label: 'Pace (PAC)' },
    { key: 'tec', label: 'Técnica (TEC)' },
    { key: 'dri', label: 'Regate (DRI)' },
    { key: 'fin', label: 'Finura (FIN)' },
    { key: 'pas', label: 'Pase (PAS)' },
];

const statColor = (value) => {
  if (value >= 16) return '#22c55e'; // green
  if (value >= 13) return '#a3e635'; // lime
  if (value >= 10) return '#eab308'; // yellow
  if (value >= 7) return '#f97316'; // orange
  return '#ef4444'; // red
};

const StatSlider = ({ stat, value, onChange }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-1">
                <label className="text-xs text-gray-300">{stat.label}</label>
                <span
                    className="font-bebas text-lg"
                    style={{ color: statColor(value) }}
                >
                    {value}
                </span>
            </div>
            <input
                type="range"
                min="0"
                max="20"
                value={value}
                onChange={(e) => onChange(stat.key, parseInt(e.target.value))}
                className="w-full accent-[#a3e635]"
            />
        </div>
    );
};

const PlayerModal = ({ visible, addPlayer }) => {
    const [playerName, setPlayerName] = useState("")
    const [stats, setStats] = useState({
        pac : 0,
        tec : 0,
        dri : 0,
        fin : 0,
        pas : 0
    })
    const [age, setAge] = useState("")
    const [position, setPosition] = useState(0)
    const [nationality, setNationality] = useState("")
    const [height, setHeight] = useState("")
    const [weight, setWeight] = useState("")

    

    const statsHandlerChange = (stat, value) => {
        const nuevo = {...stats}
        nuevo[stat] = value
        setStats(nuevo)
    }

    return <div id="modal" 
            className={ `${ !visible ? "hidden" : "" } fixed inset-0 z-50 flex items-center justify-center modal-overlay` }>
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="modal-box relative bg-[#1a2e1a] border border-[#2d5a27] rounded-2xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#2d5a27]">
                <h2 id="modalTitle" className="bebas text-2xl text-[#a3e635] tracking-widest">Registrar Jugador</h2>
                <button className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            <div className="px-6 py-5 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-1">Nombre</label>
                        <input id="f_name" type="text" placeholder="Ej. Lionel Messi"
                            className="w-full bg-[#111811] border border-[#2d5a27] text-gray-100 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635] placeholder-gray-600" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <label className="block text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-1">Posición</label>
                        <select id="f_position"
                            className="w-full bg-[#111811] border border-[#2d5a27] text-gray-100 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635]">
                            <option value="">Seleccionar…</option>
                            <option>Arquero</option>
                            <option>Defensa</option>
                            <option>Mediocampista</option>
                            <option>Delantero</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-1">Edad</label>
                        <input id="f_age" type="number" min="15" max="45" placeholder="25"
                            className="w-full bg-[#111811] border border-[#2d5a27] text-gray-100 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635] placeholder-gray-600" />
                    </div>
                    <div>
                        <label className="block text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-1">Nac.</label>
                        <input id="f_nat" type="text" maxLength="3" placeholder="ARG"
                            className="w-full bg-[#111811] border border-[#2d5a27] text-gray-100 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635] placeholder-gray-600 uppercase" />
                    </div>
                    <div>
                        <label className="block text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-1">Altura (cm)</label>
                        <input id="f_height" type="number" min="150" max="220" placeholder="175"
                            className="w-full bg-[#111811] border border-[#2d5a27] text-gray-100 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635] placeholder-gray-600" />
                    </div>
                    <div>
                        <label className="block text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-1">Peso (kg)</label>
                        <input id="f_weight" type="number" min="50" max="120" placeholder="72"
                            className="w-full bg-[#111811] border border-[#2d5a27] text-gray-100 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-[#a3e635] placeholder-gray-600" />
                    </div>
                </div>
                <div>
                    <p className="text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-3">Estadísticas (0 – 20)</p>
                    <div>
                        <p className="text-xs text-[#a3e635] font-semibold uppercase tracking-widest mb-3">
                            Estadísticas (0 – 20)
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                            {STATS.map((stat) => (
                                <StatSlider
                                    key={stat.key}
                                    stat={stat}
                                    onChange={statsHandlerChange}
                                />
                            ))}
                        </div>
                    </div>

                </div>

            </div>
            <div className="px-6 py-4 border-t border-[#2d5a27] flex justify-end gap-3">
                <button className="px-4 py-2 text-sm text-gray-300 hover:text-white border border-[#2d5a27] rounded-lg transition-colors">Cancelar</button>
                <button className="px-5 py-2 text-sm font-semibold bg-[#a3e635] hover:bg-[#bef264] text-[#111811] rounded-lg transition-colors"
                    onClick={ async () => {
                        console.log(stats)
                        //await addPlayer( { name: "Lionel Messi", age: 26, nat: "ARG", position: "Delantero", height: 194, weight: 88, pac: 18, tec: 16, dri: 15, fin: 20, pas: 13 } )
                    } }>
                    Guardar
                </button>
            </div>
        </div>
    </div>
}

export default PlayerModal