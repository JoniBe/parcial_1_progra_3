const API_BASE_URL = 'https://utnfra-api-pinturas.onrender.com'

class ApiService {
    async getPinturas() {
        const response = await fetch(`${API_BASE_URL}/pinturas`)
        return await response.json()
    }

    async getPinturaById(id) {
        const response = await fetch(`${API_BASE_URL}/pinturas/${id}`)
        return await response.json()
    }

    async createPintura(pintura) {
        const requestOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pintura),
        }
        const response = await fetch(`${API_BASE_URL}/pinturas`, requestOptions)
        return await response.json()
    }

    async updatePintura(id, pintura) {
        const requestOptions = {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pintura),
        }

        const response = await fetch(`${API_BASE_URL}/pinturas/${id}`, requestOptions)
        return await response.json()
    }

    async deleteUsuario(id) {
        const requestOptions = {
            method: 'DELETE',
        }

        const response = await fetch(`${API_BASE_URL}/pinturas/${id}`, requestOptions)
        return await response.json()
    }
}

window.apiService = new ApiService()