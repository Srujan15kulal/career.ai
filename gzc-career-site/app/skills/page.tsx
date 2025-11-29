'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import { Code, Database, Cloud, Shield, Zap, Target } from 'lucide-react'

// Sample skills data - in production, this would come from an API
const skillsData = {
  intel: [
    { id: 'vlsi', name: 'VLSI Design', category: 'Hardware', level: 'Advanced' },
    { id: 'semiconductor', name: 'Semiconductor Physics', category: 'Hardware', level: 'Advanced' },
    { id: 'cad', name: 'CAD Tools', category: 'Tools', level: 'Intermediate' },
    { id: 'verilog', name: 'Verilog/VHDL', category: 'Programming', level: 'Advanced' },
  ],
  qualcomm: [
    { id: 'wireless', name: 'Wireless Communication', category: 'Communication', level: 'Advanced' },
    { id: '5g', name: '5G Technology', category: 'Communication', level: 'Advanced' },
    { id: 'dsp', name: 'Digital Signal Processing', category: 'Signal Processing', level: 'Advanced' },
    { id: 'matlab', name: 'MATLAB', category: 'Programming', level: 'Intermediate' },
  ],
  google: [
    { id: 'algorithms', name: 'Algorithms & Data Structures', category: 'Programming', level: 'Advanced' },
    { id: 'machine-learning', name: 'Machine Learning', category: 'AI/ML', level: 'Advanced' },
    { id: 'python', name: 'Python', category: 'Programming', level: 'Advanced' },
    { id: 'cloud', name: 'Cloud Computing', category: 'Infrastructure', level: 'Intermediate' },
  ],
  tesla: [
    { id: 'electric-vehicles', name: 'Electric Vehicle Systems', category: 'Automotive', level: 'Advanced' },
    { id: 'battery', name: 'Battery Technology', category: 'Energy', level: 'Advanced' },
    { id: 'autonomous', name: 'Autonomous Driving', category: 'AI/ML', level: 'Advanced' },
    { id: 'embedded', name: 'Embedded Systems', category: 'Hardware', level: 'Intermediate' },
  ],
  // Add more companies as needed
}

const categoryIcons = {
  Programming: Code,
  Hardware: Zap,
  Communication: Target,
  'AI/ML': Shield,
  Infrastructure: Cloud,
  Database: Database,
  Tools: Code,
  Automotive: Zap,
  Energy: Zap,
  'Signal Processing': Target,
}

export default function SkillsPage() {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [requiredSkills, setRequiredSkills] = useState<any[]>([])
  const [companyType, setCompanyType] = useState<string>('')
  const router = useRouter()

  useEffect(() => {
    // Load selected companies from localStorage
    const companies = JSON.parse(localStorage.getItem('selectedCompanies') || '[]')
    const type = localStorage.getItem('companyType') || ''
    
    setSelectedCompanies(companies)
    setCompanyType(type)
    
    // Generate required skills based on selected companies
    const skills = companies.flatMap((company: string) => 
      skillsData[company as keyof typeof skillsData] || []
    )
    
    // Remove duplicates based on skill id
    const uniqueSkills = skills.filter((skill, index, self) => 
      index === self.findIndex(s => s.id === skill.id)
    )
    
    setRequiredSkills(uniqueSkills)
  }, [])

  const handleExploreRoadmap = () => {
    router.push('/roadmap')
  }

  const getCategoryIcon = (category: string) => {
    const Icon = categoryIcons[category as keyof typeof categoryIcons] || Code
    return <Icon className="w-4 h-4" />
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={true} />
      
      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Required Skills
          </h1>
          <p className="text-gray-600 text-lg">
            Based on your selected {companyType === 'core' ? 'core' : 'passion'} companies
          </p>
        </div>

        {selectedCompanies.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Selected Companies:</h2>
            <div className="flex flex-wrap gap-2">
              {selectedCompanies.map((company) => (
                <span
                  key={company}
                  className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {company.charAt(0).toUpperCase() + company.slice(1)}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {requiredSkills.map((skill) => (
            <Card key={skill.id} className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {getCategoryIcon(skill.category)}
                  <span className="text-sm text-gray-600">{skill.category}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${getLevelColor(skill.level)}`}>
                  {skill.level}
                </span>
              </div>
              
              <h3 className="font-semibold text-gray-900 mb-2">{skill.name}</h3>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Required for your target companies</span>
              </div>
            </Card>
          ))}
        </div>

        {requiredSkills.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Skills Found</h3>
            <p className="text-gray-600">
              Please select companies first to see required skills.
            </p>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={handleExploreRoadmap}
            className="btn-primary px-8 py-3 text-lg font-semibold"
          >
            Explore Year-wise Roadmap
          </button>
        </div>
      </div>
      
      <BottomNav />
    </div>
  )
}

