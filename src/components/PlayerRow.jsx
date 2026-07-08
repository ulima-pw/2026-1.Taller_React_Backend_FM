const POS_CONFIG = {
    Arquero: { abbr: 'ARQ', badge: 'border border-blue-500/50 text-blue-300 bg-blue-500/10' },
    Defensa: { abbr: 'DEF', badge: 'border border-orange-500/50 text-orange-300 bg-orange-500/10' },
    Mediocampista: { abbr: 'MED', badge: 'border border-purple-500/50 text-purple-300 bg-purple-500/10' },
    Delantero: { abbr: 'DEL', badge: 'border border-red-500/50 text-red-300 bg-red-500/10' },
};

const getInitials = (name) => {
    return name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
};

const statColor = (value) => {
  if (value >= 16) return '#22c55e'; // green
  if (value >= 13) return '#a3e635'; // lime
  if (value >= 10) return '#eab308'; // yellow
  if (value >= 7) return '#f97316'; // orange
  return '#ef4444'; // red
};

const StatCell = ({ value }) => (
    <div className="flex items-center justify-center gap-2">
        <div className="text-xs font-semibold text-gray-100 w-6 text-center">{value}</div>
        <div className="flex-1 bg-[#0f1a0f] rounded-full h-2 overflow-hidden">
            <div
                className="h-full transition-all duration-300"
                style={{
                    width: `${(value / 20) * 100}%`,
                    backgroundColor: statColor(value),
                }}
            />
        </div>
    </div>
);

const PlayerRow = ({ player, onEdit, onDelete }) => {
    const posConfig = POS_CONFIG[player.position] || {};

    return (
        <tr className="hover:bg-[#1a2e1a]/60 transition-colors group">
            <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#2d5a27] flex items-center justify-center text-xs font-bold text-[#a3e635] flex-shrink-0">
                        {getInitials(player.name)}
                    </div>
                    <span className="font-medium text-gray-100">{player.name}</span>
                </div>
            </td>
            <td className="px-3 py-3 text-center">
                <span className={`text-xs px-2 py-0.5 rounded font-semibold`}>
                    -
                </span>
            </td>
            <td className="px-3 py-3 text-center text-gray-300">{player.age}</td>
            <td className="px-3 py-3 text-center text-gray-300 uppercase tracking-widest text-xs">
                {player.nat.shortName}
            </td>
            <td className="px-3 py-3 text-center text-gray-300">{player.height} cm</td>
            <td className="px-3 py-3 text-center text-gray-300">{player.weight} kg</td>
            <td className="px-3 py-3">
                <StatCell value={player.attributes.pac} />
            </td>
            <td className="px-3 py-3">
                <StatCell value={player.attributes.tec} />
            </td>
            <td className="px-3 py-3">
                <StatCell value={player.attributes.dri} />
            </td>
            <td className="px-3 py-3">
                <StatCell value={player.attributes.fin} />
            </td>
            <td className="px-3 py-3">
                <StatCell value={player.attributes.pas} />
            </td>
            <td className="px-3 py-3 text-center">
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={() => onEdit(player.id)}
                        title="Editar"
                        className="text-gray-400 hover:text-[#a3e635] transition-colors p-1"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5m-1.414-9.414a2 2 0 1 1 2.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(player.id)}
                        title="Eliminar"
                        className="text-gray-400 hover:text-red-400 transition-colors p-1"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3M4 7h16"
                            />
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default PlayerRow