const RUTA_BACKEND = "https://two026-1-taller-backend-fm.onrender.com"

const playerService = () => {
    const getPlayers = async () => {
        const resp = await fetch(`${RUTA_BACKEND}/api/players`)
        const data = await resp.json()
        return data
    }

    const addPlayer = async (player) => {
        const resp = await fetch(`${RUTA_BACKEND}/api/players`, {
            method : "post",
            body : JSON.stringify(player),
            headers : {
                "Content-Type" : "application/json"
            }
        })

        if (!resp.ok) {
            // Error
            console.error("Hubo error en la conexion")
            return await resp.json()
        }
        return await resp.json()
    }

    return {
        getPlayers,
        addPlayer
    }
}

export default playerService