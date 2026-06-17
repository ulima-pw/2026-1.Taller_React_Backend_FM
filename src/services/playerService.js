const RUTA_BACKEND = "http://localhost:5000"

const playerService = () => {
    const getPlayers = async () => {
        const resp = await fetch(`${RUTA_BACKEND}/api/players`)
        const data = await resp.json()
        return data
    }

    return {
        getPlayers
    }
}

export default playerService