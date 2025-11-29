'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Card from '@/components/Card'
import { Briefcase, Heart, ArrowRight } from 'lucide-react'

const careerOptions = [
  {
    id: 'branch',
    title: 'Branch Career',
    subtitle: 'Core Engineering Path',
    description: 'Focus on your academic stream and build expertise in your chosen field. This path emphasizes technical depth and specialization.',
    icon: Briefcase,
    color: 'bg-blue-500',
    features: [
      'Deep technical knowledge',
      'Industry-specific skills',
      'Professional certifications',
      'Career advancement in your field'
    ]
  },
  {
    id: 'passion',
    title: 'Passion Career',
    subtitle: 'Interest-Based Path',
    description: 'Pursue your personal interests and passions. This path allows you to explore diverse opportunities beyond your academic background.',
    icon: Heart,
    color: 'bg-pink-500',
    features: [
      'Follow your interests',
      'Diverse skill development',
      'Creative opportunities',
      'Personal fulfillment'
    ]
  }
]

export default function CareerPage() {
  const [selectedCareer, setSelectedCareer] = useState<string>('')
  const router = useRouter()

  const handleCareerSelect = (careerId: string) => {
    setSelectedCareer(careerId)
  }

  const handleContinue = () => {
    if (selectedCareer) {
      // Save selected career path to localStorage
      localStorage.setItem('selectedCareer', selectedCareer)
      
      // Navigate to appropriate companies page
      if (selectedCareer === 'branch') {
        router.push('/companies?type=core')
      } else {
        router.push('/companies?type=passion')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Choose Your Career Path
          </h1>
          <p className="text-gray-600 text-lg">
            Select the career path that best aligns with your goals and aspirations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {careerOptions.map((option) => {
            const Icon = option.icon
            const isSelected = selectedCareer === option.id
            
            return (
              <Card
                key={option.id}
                onClick={() => handleCareerSelect(option.id)}
                selected={isSelected}
                className="p-8 h-full"
              >
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${option.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{option.title}</h2>
                  <p className="text-primary-600 font-medium">{option.subtitle}</p>
                </div>
                
                <p className="text-gray-600 mb-6 text-center">
                  {option.description}
                </p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                  {option.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedCareer}
            className="btn-primary px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 mx-auto"
          >
            <span>Continue</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

