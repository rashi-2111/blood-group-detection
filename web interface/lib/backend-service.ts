import { config } from './config'

export interface PredictionResponse {
  blood_group: string
  confidence: number
}

export interface ErrorResponse {
  error: string
}

export interface HealthResponse {
  status: string
  model: string
}

class BackendService {
  private baseUrl: string

  constructor() {
    this.baseUrl = config.backendUrl
  }

  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error(`Backend request failed for ${endpoint}:`, error)
      throw new Error(
        error instanceof Error 
          ? error.message 
          : 'Failed to connect to backend service'
      )
    }
  }

  async checkHealth(): Promise<HealthResponse> {
    return this.makeRequest<HealthResponse>(config.endpoints.health)
  }

  async predictBloodGroup(file: File): Promise<PredictionResponse> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch(`${this.baseUrl}${config.endpoints.predict}`, {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }))
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    if (data.error) {
      throw new Error(data.error)
    }

    return data
  }

  async isBackendAvailable(): Promise<boolean> {
    try {
      await this.checkHealth()
      return true
    } catch {
      return false
    }
  }
}

export const backendService = new BackendService()
