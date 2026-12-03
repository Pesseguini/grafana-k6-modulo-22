import http from 'k6/http'
import { BASE_URL } from '../config/config.js'

export function getToken() {
    const url = `${BASE_URL}/api/login`
    const payload = JSON.stringify({

        "email": "admin@biblioteca.com",
        "password": "admin123"

    }
    )

    const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
}

    const response = http.post(url, payload, { headers })

    const token = response.json('token')


    console.log('Token gerado:' + token)

     return token
}