'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import { CheckCircle, Circle, TrendingUp, Calendar } from 'lucide-react'

const roadmapData = {
  year1: {
    title: 'Foundation Explorer',
    subtitle: '1st Year',
    skills: [
      { id: 'programming-basics', name: 'Programming Basics', completed: true },
      { id: 'data-structures', name: 'Data Structures', completed: true },
      { id: 'algorithms', name: 'Basic Algorithms', completed: true },
      { id: 'mathematics', name: 'Mathematics for CS', completed: true },
      { id: 'computer-architecture', name: 'Computer Architecture', completed: false },
      { id: 'operating-systems', name: 'Operating Systems', completed: false },
      { id: 'networking', name: 'Computer Networks', completed: false },
      { id: 'databases', name: 'Database Systems', completed: false },
      { id: 'software-engineering', name: 'Software Engineering', completed: false },
    ]
  },
  year2: {
    title: 'Core Builder',
    subtitle: '2nd Year',
    skills: [
      { id: 'advanced-algorithms', name: 'Advanced Algorithms', completed: true },
      { id: 'machine-learning', name: 'Machine Learning', completed: true },
      { id: 'web-development', name: 'Web Development', completed: true },
      { id: 'mobile-development', name: 'Mobile Development', completed: false },
      { id: 'cloud-computing', name: 'Cloud Computing', completed: false },
      { id: 'cybersecurity', name: 'Cybersecurity', completed: false },
      { id: 'devops', name: 'DevOps Practices', completed: false },
      { id: 'microservices', name: 'Microservices Architecture', completed: false },
      { id: 'big-data', name: 'Big Data Technologies', completed: false },
    ]
  },
  year3: {
    title: 'Specialist Explorer',
    subtitle: '3rd Year',
    skills: [
      { id: 'ai-advanced', name: 'Advanced AI/ML', completed: false },
      { id: 'blockchain', name: 'Blockchain Technology', completed: false },
      { id: 'iot', name: 'Internet of Things', completed: false },
      { id: 'edge-computing', name: 'Edge Computing', completed: false },
      { id: 'quantum-computing', name: 'Quantum Computing', completed: false },
      { id: 'augmented-reality', name: 'AR/VR Development', completed: false },
      { id: 'robotics', name: 'Robotics & Automation', completed: false },
      { id: 'biotech', name: 'Biotechnology Integration', completed: false },
      { id: 'sustainability', name: 'Sustainable Tech', completed: false },
    ]
  },
  year4: {
    title: 'Industry Ready',
    subtitle: '4th Year',
    skills: [
      { id: 'leadership', name: 'Technical Leadership', completed: false },
      { id: 'project-management', name: 'Project Management', completed: false },
      { id: 'entrepreneurship', name: 'Tech Entrepreneurship', completed: false },
      { id: 'research', name: 'Research & Innovation', completed: false },
      { id: 'consulting', name: 'Technology Consulting', completed: false },
      { id: 'product-management', name: 'Product Management', completed: false },
      { id: 'data-science', name: 'Data Science', completed: false },
      { id: 'full-stack', name: 'Full Stack Development', completed: false },
      { id: 'specialization', name: 'Domain Specialization', completed: false },
    ]
  }
}

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState(roadmapData)
  const [overallProgress, setOverallProgress] = useState(0)

  useEffect(() => {
    // Load progress from localStorage
    const savedProgress = localStorage.getItem('roadmapProgress')
    if (savedProgress) {
      setRoadmap(JSON.parse(savedProgress))
    }
    calculateOverallProgress()
  }, [])

  const calculateOverallProgress = () => {
    let totalSkills = 0
    let completedSkills = 0

    Object.values(roadmap).forEach(year => {
      year.skills.forEach(skill => {
        totalSkills++
        if (skill.completed) completedSkills++
      })
    })

    setOverallProgress(completedSkills)
  }

  const handleSkillToggle = (yearKey: string, skillId: string) => {
    setRoadmap(prev => {
      const updated = {
        ...prev,
        [yearKey]: {
          ...prev[yearKey as keyof typeof prev],
          skills: prev[yearKey as keyof typeof prev].skills.map(skill =>
            skill.id === skillId ? { ...skill, completed: !skill.completed } : skill
          )
        }
      }
      
      // Save to localStorage
      localStorage.setItem('roadmapProgress', JSON.stringify(updated))
      
      // Update overall progress
      setTimeout(calculateOverallProgress, 0)
      
      return updated
    })
  }

  const getYearProgress = (yearSkills: any[]) => {
    const completed = yearSkills.filter(skill => skill.completed).length
    return { completed, total: yearSkills.length }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={true} />
      
      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Your Career Roadmap
          </h1>
          <div className="bg-primary-100 text-primary-800 px-6 py-3 rounded-full inline-block">
            <span className="font-semibold">
              Overall Progress: {overallProgress}/33 Skills Completed
            </span>
          </div>
        </div>

        {/* Year Cards */}
        <div className="space-y-8">
          {Object.entries(roadmap).map(([yearKey, yearData]) => {
            const progress = getYearProgress(yearData.skills)
            
            return (
              <Card key={yearKey} className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-1">
                      {yearData.title}
                    </h2>
                    <p className="text-gray-600">{yearData.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {progress.completed}/{progress.total}
                    </div>
                    <div className="text-sm text-gray-600">Skills Completed</div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(progress.completed / progress.total) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Skills List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {yearData.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => handleSkillToggle(yearKey, skill.id)}
                    >
                      {skill.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400" />
                      )}
                      <span className={`flex-1 ${skill.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>

        {/* Tips Section */}
        <div className="mt-8">
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-3">💡 Tips for Success</h3>
            <ul className="space-y-2 text-blue-800">
              <li>• Focus on completing skills in order for better understanding</li>
              <li>• Practice regularly with mock tests to reinforce learning</li>
              <li>• Upload certificates to track your achievements</li>
              <li>• Review and update your progress regularly</li>
            </ul>
          </Card>
        </div>
      </div>
      
      <BottomNav />
    </div>
  )
}

