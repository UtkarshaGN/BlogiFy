import React, { useState } from 'react'

function Login() {

  const [email, setEmail] = useState('')
const[password, setPassword] = useState('')

const handleSubmit = (e)=>{
e.preventDefault()


}

  return (
    <div className='min-h-screen bg-blue-50 flex items-center justify-center'>

      <div className='w-full max-w-md mx-4'>

        <form onSubmit ={handleSubmit}  className='bg-white p-8 rounded-2xl shadow-lg'>

          <h2 className='text-3xl font-bold text-center mb-2'>
            Welcome Back
          </h2>

          <p className='text-gray-500 text-center mb-8'>
            Login to your account
          </p>

          <input
            type='email'
            placeholder='Enter your email'
            value={email}
            onChange={e=>setEmail(e.target.value)}
            className='w-full p-3 border rounded-lg mb-4 outline-blue-500'
            required
          />

          <input
            type='password'
            placeholder='Enter your password'
            value={password}
            onChange={e=>setPassword(e.target.value)}
            className='w-full p-3 border rounded-lg mb-6 outline-blue-500'
            required
          />

          <button className='w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700'>
            Login
          </button>

          <p className='text-center mt-6 text-sm'>
            Don't have an account?
            <span className='text-blue-600 ml-1 cursor-pointer'>
              Sign up
            </span>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Login