import type { LeadStatus } from '@prisma/client'

export interface Lead {
  id: string
  name: string
  email: string
  budget: string
  message: string
  status: LeadStatus
  createdAt: Date | string
  updatedAt: Date | string
}

export interface LeadsResponse {
  leads: Lead[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface DashboardStats {
  total: number
  new: number
  contacted: number
  closed: number
}

export interface MonthlyData {
  month: string
  count: number
}

export interface StatusData {
  name: string
  value: number
  color: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}
