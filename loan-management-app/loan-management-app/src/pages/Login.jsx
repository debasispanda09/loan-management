import { useState } from 'react'
import { LogIn } from 'lucide-react'
import './Login.css'

export default function Login({ onLogin, setUsers }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState('')
  const [role, setRole] = useState('borrower')

  const sampleUsers = [
    { id: 1, name: 'Admin User', email: 'admin@loanhub.com', password: 'admin123', role: 'admin' },
    { id: 2, name: 'John Lender', email: 'lender@loanhub.com', password: 'lender123', role: 'lender' },
    { id: 3, name: 'Jane Borrower', email: 'borrower@loanhu.com', password: 'borrower123', role: 'borrower' },
    { id: 4, name: 'Analyst Pro', email: 'analyst@loanhu.com', password: 'analyst123', role: 'analyst' }
  ]

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    const user = sampleUsers.find(u => u.email === email && u.password === password)

    if (user) {
      const { password, ...userWithoutPassword } = user
      onLogin(userWithoutPassword)
      setUsers(sampleUsers.map(({ password, ...u }) => u))
    } else {
      setError('Invalid email or password')
    }
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    setError('')

    if (!name || !email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (sampleUsers.some(u => u.email === email)) {
      setError('Email already registered')
      return
    }

    const newUser = {
      id: sampleUsers.length + 1,
      name,
      email,
      password,
      role
    }

    const { password: pwd, ...userWithoutPassword } = newUser
    onLogin(userWithoutPassword)
    setUsers([...sampleUsers.map(({ password, ...u }) => u), userWithoutPassword])
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="login-icon">💰</span>
          <h1>LoanHub</h1>
          <p>Financial Loan Management System</p>
        </div>

        <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="login-form">
          <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>

          {error && <div className="alert alert-error">{error}</div>}

          {isSignUp && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {isSignUp && (
            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="borrower">Borrower</option>
                <option value="lender">Lender</option>
                <option value="analyst">Financial Analyst</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block">
            <LogIn size={20} />
            {isSignUp ? 'Create Account' : 'Login'}
          </button>
        </form>

        <div className="login-divider">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
        </div>

        <button
          onClick={() => {
            setIsSignUp(!isSignUp)
            setError('')
            setEmail('')
            setPassword('')
            setName('')
          }}
          className="btn btn-outline btn-block"
        >
          {isSignUp ? 'Sign In' : 'Create Account'}
        </button>

        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <ul>
            <li><strong>Admin:</strong> admin@loanhu.com / admin123</li>
            <li><strong>Lender:</strong> lender@loanhu.com / lender123</li>
            <li><strong>Borrower:</strong> borrower@loanhu.com / borrower123</li>
            <li><strong>Analyst:</strong> analyst@loanhu.com / analyst123</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
