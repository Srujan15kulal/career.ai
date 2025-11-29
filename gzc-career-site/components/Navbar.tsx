'use client'

import { Settings, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavbarProps {
  showSettings?: boolean
  showProfile?: boolean
}

export default function Navbar({ showSettings = true, showProfile = true }: NavbarProps) {
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <div className="flex items-center space-x-4">
          {showSettings && (
            <Link href="/settings" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </Link>
          )}
        </div>
        
        <div className="flex-1 text-center">
          <h1 className="text-lg font-semibold text-gray-900">
            {pathname === '/' && 'Welcome'}
            {pathname === '/interests' && 'Pick Your Interest'}
            {pathname === '/stream' && 'Choose Stream'}
            {pathname === '/career' && 'Career Choice'}
            {pathname === '/companies' && 'Select Companies'}
            {pathname === '/skills' && 'Required Skills'}
            {pathname === '/home' && 'Dashboard'}
            {pathname === '/roadmap' && 'Roadmap'}
            {pathname === '/certificates' && 'Certificates'}
            {pathname === '/mocktest' && 'Mock Test'}
            {pathname === '/reqcerts' && 'Required Certificates'}
            {pathname === '/profile' && 'Profile'}
            {pathname === '/settings' && 'Settings'}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {showProfile && (
            <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <User className="w-5 h-5 text-gray-600" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

