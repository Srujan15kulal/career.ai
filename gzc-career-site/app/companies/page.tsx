'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Card from '@/components/Card'
import { Building2, Star, Check } from 'lucide-react'

const coreCompanies = [
  { id: 'intel', name: 'Intel', logo: '🔵', description: 'Semiconductor manufacturing', rating: 4.5 },
  { id: 'qualcomm', name: 'Qualcomm', logo: '🟡', description: 'Wireless technology', rating: 4.3 },
  { id: 'texas-instruments', name: 'Texas Instruments', logo: '🟠', description: 'Analog electronics', rating: 4.2 },
  { id: 'analog-devices', name: 'Analog Devices', logo: '🟢', description: 'Signal processing', rating: 4.1 },
  { id: 'nxp', name: 'NXP', logo: '🔴', description: 'Automotive semiconductors', rating: 4.0 },
  { id: 'broadcom', name: 'Broadcom', logo: '🟣', description: 'Infrastructure software', rating: 4.4 },
  { id: 'amd', name: 'AMD', logo: '🔴', description: 'Microprocessors', rating: 4.6 },
  { id: 'nvidia', name: 'NVIDIA', logo: '🟢', description: 'Graphics processing', rating: 4.7 },
]

const passionCompanies = [
  { id: 'google', name: 'Google', logo: '🔵', description: 'Technology & AI', rating: 4.8 },
  { id: 'tesla', name: 'Tesla', logo: '🔴', description: 'Electric vehicles', rating: 4.6 },
  { id: 'isro', name: 'ISRO', logo: '🟠', description: 'Space research', rating: 4.4 },
  { id: 'amd', name: 'AMD', logo: '🔴', description: 'Semiconductors', rating: 4.5 },
  { id: 'nvidia', name: 'NVIDIA', logo: '🟢', description: 'AI & Graphics', rating: 4.7 },
  { id: 'microsoft', name: 'Microsoft', logo: '🔵', description: 'Software & Cloud', rating: 4.6 },
  { id: 'apple', name: 'Apple', logo: '⚫', description: 'Consumer electronics', rating: 4.7 },
  { id: 'amazon', name: 'Amazon', logo: '🟠', description: 'E-commerce & Cloud', rating: 4.5 },
]

export default function CompaniesPage() {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [companyType, setCompanyType] = useState<'core' | 'passion'>('core')
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const type = searchParams.get('type') as 'core' | 'passion'
    if (type) {
      setCompanyType(type)
    }
  }, [searchParams])

  const companies = companyType === 'core' ? coreCompanies : passionCompanies

  const handleCompanyToggle = (companyId: string) => {
    setSelectedCompanies(prev => {
      if (prev.includes(companyId)) {
        return prev.filter(id => id !== companyId)
      } else if (prev.length < 3) {
        return [...prev, companyId]
      }
      return prev
    })
  }

  const handleContinue = () => {
    if (selectedCompanies.length > 0) {
      // Save selected companies to localStorage
      localStorage.setItem('selectedCompanies', JSON.stringify(selectedCompanies))
      localStorage.setItem('companyType', companyType)
      router.push('/skills')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Select Your Dream Companies
          </h1>
          <p className="text-gray-600 text-lg mb-4">
            Choose up to 3 companies you'd like to work for. We'll help you build the skills needed.
          </p>
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full">
            <span className="text-sm font-medium">
              {companyType === 'core' ? 'Core Engineering' : 'Passion-Based'} Companies
            </span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Selected: {selectedCompanies.length}/3
            </h2>
            {selectedCompanies.length === 3 && (
              <span className="text-sm text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                Maximum selection reached
              </span>
            )}
          </div>
        </div>

        <div className="overflow-x-auto pb-4">
          <div className="flex space-x-4 min-w-max">
            {companies.map((company) => {
              const isSelected = selectedCompanies.includes(company.id)
              const isDisabled = !isSelected && selectedCompanies.length >= 3
              
              return (
                <Card
                  key={company.id}
                  onClick={() => !isDisabled && handleCompanyToggle(company.id)}
                  selected={isSelected}
                  className={`p-6 w-64 flex-shrink-0 ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-3">{company.logo}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">{company.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{company.description}</p>
                    
                    <div className="flex items-center justify-center space-x-1 mb-4">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600">{company.rating}</span>
                    </div>
                    
                    {isSelected && (
                      <div className="flex items-center justify-center space-x-2 text-primary-600">
                        <Check className="w-4 h-4" />
                        <span className="text-sm font-medium">Selected</span>
                      </div>
                    )}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        <div className="text-center mt-8">
          <button
            onClick={handleContinue}
            disabled={selectedCompanies.length === 0}
            className="btn-primary px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue with {selectedCompanies.length} {selectedCompanies.length === 1 ? 'company' : 'companies'}
          </button>
        </div>
      </div>
    </div>
  )
}

