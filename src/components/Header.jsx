import { FileSearch, Shield } from 'lucide-react'

function Header() {
  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl">
              <FileSearch className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                PlagiaCheck
              </h1>
              <p className="text-sm text-gray-600">AI-Powered Plagiarism Detection</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-lg">
            <Shield className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">Secure & Private</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
