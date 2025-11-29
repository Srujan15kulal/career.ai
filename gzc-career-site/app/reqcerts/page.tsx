'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import { 
  Award, 
  ExternalLink, 
  CheckCircle, 
  Clock,
  Star,
  Target
} from 'lucide-react'

interface RequiredCertificate {
  id: string
  title: string
  provider: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  cost: string
  description: string
  url: string
  priority: 'High' | 'Medium' | 'Low'
  completed?: boolean
}

export default function RequiredCertificatesPage() {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [selectedStream, setSelectedStream] = useState<string>('')
  const [selectedCareer, setSelectedCareer] = useState<string>('')
  const [requiredCerts, setRequiredCerts] = useState<RequiredCertificate[]>([])
  const [filterCategory, setFilterCategory] = useState<string>('all')

  useEffect(() => {
    // Load user selections from localStorage
    const companies = JSON.parse(localStorage.getItem('selectedCompanies') || '[]')
    const stream = localStorage.getItem('selectedStream') || ''
    const career = localStorage.getItem('selectedCareer') || ''
    
    setSelectedCompanies(companies)
    setSelectedStream(stream)
    setSelectedCareer(career)
    
    // Generate required certificates based on selections
    const certificates = generateRequiredCertificates(companies, stream, career)
    setRequiredCerts(certificates)
  }, [])

  const generateRequiredCertificates = (
    companies: string[], 
    stream: string, 
    career: string
  ): RequiredCertificate[] => {
    const baseCertificates: RequiredCertificate[] = [
      {
        id: '1',
        title: 'AWS Cloud Practitioner',
        provider: 'Amazon Web Services',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '3-4 weeks',
        cost: 'Free',
        description: 'Foundation level certification for AWS cloud services',
        url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
        priority: 'High'
      },
      {
        id: '2',
        title: 'Microsoft Azure Fundamentals',
        provider: 'Microsoft',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '2-3 weeks',
        cost: 'Free',
        description: 'Basic understanding of cloud concepts and Azure services',
        url: 'https://docs.microsoft.com/en-us/certifications/azure-fundamentals/',
        priority: 'Medium'
      },
      {
        id: '3',
        title: 'Google Cloud Digital Leader',
        provider: 'Google',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '2-3 weeks',
        cost: 'Free',
        description: 'Digital transformation and Google Cloud fundamentals',
        url: 'https://cloud.google.com/certification/cloud-digital-leader',
        priority: 'Medium'
      },
      {
        id: '4',
        title: 'CompTIA A+',
        provider: 'CompTIA',
        category: 'hardware',
        difficulty: 'Intermediate',
        duration: '3-4 months',
        cost: '$232',
        description: 'IT fundamentals and hardware support certification',
        url: 'https://www.comptia.org/certifications/a',
        priority: 'High'
      },
      {
        id: '5',
        title: 'Cisco CCNA',
        provider: 'Cisco',
        category: 'networking',
        difficulty: 'Intermediate',
        duration: '4-6 months',
        cost: '$300',
        description: 'Cisco networking fundamentals and routing',
        url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html',
        priority: 'High'
      },
      {
        id: '6',
        title: 'Python Programming',
        provider: 'Coursera/edX',
        category: 'programming',
        difficulty: 'Beginner',
        duration: '2-3 months',
        cost: 'Free-$50',
        description: 'Learn Python programming fundamentals',
        url: 'https://www.coursera.org/specializations/python',
        priority: 'High'
      },
      {
        id: '7',
        title: 'Machine Learning Specialization',
        provider: 'Coursera',
        category: 'ai-ml',
        difficulty: 'Advanced',
        duration: '6-8 months',
        cost: '$49/month',
        description: 'Comprehensive machine learning course by Andrew Ng',
        url: 'https://www.coursera.org/specializations/machine-learning-introduction',
        priority: 'Medium'
      },
      {
        id: '8',
        title: 'Data Science Professional',
        provider: 'IBM',
        category: 'data-science',
        difficulty: 'Intermediate',
        duration: '4-6 months',
        cost: '$39/month',
        description: 'Data science and analytics certification',
        url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
        priority: 'Medium'
      }
    ]

    // Filter certificates based on user selections
    let filteredCerts = baseCertificates

    // Add company-specific certificates
    if (companies.includes('google')) {
      filteredCerts.push({
        id: '9',
        title: 'Google IT Support Professional',
        provider: 'Google',
        category: 'support',
        difficulty: 'Beginner',
        duration: '6 months',
        cost: 'Free',
        description: 'IT support fundamentals and troubleshooting',
        url: 'https://www.coursera.org/professional-certificates/google-it-support',
        priority: 'High'
      })
    }

    if (companies.includes('microsoft')) {
      filteredCerts.push({
        id: '10',
        title: 'Microsoft 365 Certified: Modern Desktop Administrator',
        provider: 'Microsoft',
        category: 'administration',
        difficulty: 'Intermediate',
        duration: '3-4 months',
        cost: '$165',
        description: 'Microsoft 365 administration and management',
        url: 'https://docs.microsoft.com/en-us/certifications/modern-desktop/',
        priority: 'High'
      })
    }

    if (companies.includes('intel') || companies.includes('amd')) {
      filteredCerts.push({
        id: '11',
        title: 'CompTIA Network+',
        provider: 'CompTIA',
        category: 'networking',
        difficulty: 'Intermediate',
        duration: '3-4 months',
        cost: '$338',
        description: 'Networking fundamentals and infrastructure',
        url: 'https://www.comptia.org/certifications/network',
        priority: 'High'
      })
    }

    return filteredCerts
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const categories = [
    { id: 'all', name: 'All Certificates' },
    { id: 'cloud', name: 'Cloud Computing' },
    { id: 'programming', name: 'Programming' },
    { id: 'networking', name: 'Networking' },
    { id: 'ai-ml', name: 'AI & Machine Learning' },
    { id: 'data-science', name: 'Data Science' },
    { id: 'hardware', name: 'Hardware' },
    { id: 'support', name: 'IT Support' },
    { id: 'administration', name: 'Administration' }
  ]

  const filteredCertificates = filterCategory === 'all' 
    ? requiredCerts 
    : requiredCerts.filter(cert => cert.category === filterCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={true} />
      
      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Required Certificates
          </h1>
          <p className="text-gray-600">
            Certificates recommended based on your career path and target companies
          </p>
        </div>

        {/* User Selections Summary */}
        {(selectedCompanies.length > 0 || selectedStream || selectedCareer) && (
          <Card className="p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Based on Your Selections:</h2>
            <div className="space-y-2">
              {selectedStream && (
                <p className="text-gray-600">
                  <span className="font-medium">Stream:</span> {selectedStream}
                </p>
              )}
              {selectedCareer && (
                <p className="text-gray-600">
                  <span className="font-medium">Career Path:</span> {selectedCareer === 'branch' ? 'Core Engineering' : 'Passion-Based'}
                </p>
              )}
              {selectedCompanies.length > 0 && (
                <div>
                  <span className="font-medium text-gray-600">Target Companies: </span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedCompanies.map((company) => (
                      <span
                        key={company}
                        className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-sm"
                      >
                        {company.charAt(0).toUpperCase() + company.slice(1)}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setFilterCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filterCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCertificates.map((certificate) => (
              <Card key={certificate.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{certificate.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{certificate.provider}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(certificate.priority)}`}>
                      {certificate.priority}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(certificate.difficulty)}`}>
                      {certificate.difficulty}
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">{certificate.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{certificate.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Target className="w-4 h-4" />
                      <span>{certificate.cost}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => window.open(certificate.url, '_blank')}
                    className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Learn More</span>
                  </button>
                  
                  {certificate.completed && (
                    <div className="flex items-center space-x-1 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Completed</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Certificates Found</h3>
            <p className="text-gray-600">
              {filterCategory === 'all' 
                ? "Please complete your profile setup to see recommended certificates."
                : `No certificates found in the ${categories.find(cat => cat.id === filterCategory)?.name} category.`
              }
            </p>
          </div>
        )}

        {/* Tips */}
        <div className="mt-8">
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-3">💡 Tips for Certification Success</h3>
            <ul className="space-y-2 text-blue-800">
              <li>• Start with beginner-level certifications to build a strong foundation</li>
              <li>• Focus on high-priority certificates that align with your target companies</li>
              <li>• Practice with hands-on labs and real-world projects</li>
              <li>• Join study groups and online communities for support</li>
              <li>• Set realistic timelines and track your progress</li>
            </ul>
          </Card>
        </div>
      </div>
      
      <BottomNav />
    </div>
  )
}

