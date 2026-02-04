import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Email:', email)
    console.log('Password:', password)
    // Login işlemleri başarılı olursa ana sayfaya yönlendir
    // navigate('/')
  }

  const handleClose = () => {
    navigate(-1) // Önceki sayfaya dön
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 md:p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Welcome Back!
          </h1>
          <p className="text-gray-600 text-sm">
            Please login to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>
            <input 
              id="email"
              type="email"
              placeholder="example@domain.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg 
                         focus:outline-none focus:border-purple-500 focus:ring-2 
                         focus:ring-purple-200 transition duration-200"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label 
              htmlFor="password" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Password
            </label>
            <input 
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg 
                         focus:outline-none focus:border-purple-500 focus:ring-2 
                         focus:ring-purple-200 transition duration-200"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input 
                type="checkbox" 
                className="w-4 h-4 text-purple-600 border-gray-300 rounded 
                           focus:ring-purple-500"
              />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a 
              href="#" 
              className="text-sm text-purple-600 hover:text-purple-700 
                         font-semibold hover:underline"
            >
              Forgot password?
            </a>
          </div>
          
          {/* Buttons */}
          <div className="space-y-3">
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 
                         text-white py-3 rounded-lg font-semibold 
                         hover:from-purple-700 hover:to-blue-700 
                         transform hover:scale-[1.02] hover:shadow-xl 
                         transition duration-200"
            >
              Login
            </button>
            
            <button 
              type="button" 
              onClick={handleClose}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg 
                         font-semibold hover:bg-gray-200 
                         transition duration-200"
            >
              Close
            </button>
          </div>

          
        </form>

        {/* Social Login (Opsiyonel) */}
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button 
              className="flex items-center justify-center px-4 py-2 
                         border border-gray-300 rounded-lg hover:bg-gray-50 
                         transition duration-200"
            >
              <span className="text-sm font-medium text-gray-700">Google</span>
            </button>
            <button 
              className="flex items-center justify-center px-4 py-2 
                         border border-gray-300 rounded-lg hover:bg-gray-50 
                         transition duration-200"
            >
              <span className="text-sm font-medium text-gray-700">GitHub</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login