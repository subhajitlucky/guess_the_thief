import Icon from '../components/icons/Icon.jsx'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/HeroPage.css'
import { motion as Motion } from 'framer-motion'
import { UserGroupIcon, ClockIcon, LightBulbIcon, TrophyIcon, ShieldCheckIcon, StarIcon } from '@heroicons/react/24/outline'
import { PlayIcon, ArrowRightIcon } from '@heroicons/react/24/solid'

function HeroPage({ username, onUsernameSubmit, isSubmitting, setIsSubmitting }) {
  const navigate = useNavigate()
  const [usernameInput, setUsernameInput] = useState('')

  const handleUsernameSubmit = (e) => {
    e.preventDefault()
    if (!usernameInput.trim()) {
      alert('Please enter a username!')
      return
    }
    setIsSubmitting(true)
    onUsernameSubmit(usernameInput.trim())
  }

  const handlePlayClick = () => {
    if (username) {
      navigate('/')
    } else {
      document.getElementById('username-section').scrollIntoView({ behavior: 'smooth' })
    }
  }

  const features = [
    {
      icon: UserGroupIcon,
      title: '4-Player Multiplayer',
      description: 'Gather your friends for an intense social deduction experience'
    },
    {
      icon: ClockIcon,
      title: 'Real-time Gameplay',
      description: 'Lightning-fast rounds with live updates and instant reactions'
    },
    {
      icon: LightBulbIcon,
      title: 'Strategy & Deception',
      description: 'Use wit, cunning, and psychology to outsmart your opponents'
    },
    {
      icon: TrophyIcon,
      title: 'Competitive Scoring',
      description: 'Earn points based on your role and climb the leaderboard'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure & Private',
      description: 'Your role is secret, rooms are private, no data stored'
    },
    {
      icon: StarIcon,
      title: 'Easy to Learn',
      description: 'Simple rules, deep gameplay, endless fun for all ages'
    }
  ]

  const roles = [
    {
      icon: 'crown',
      name: 'King',
      points: '1000 pts',
      description: 'Commands the Police to find the Thief',
      gradient: 'from-yellow-400 to-orange-500'
    },
    {
      icon: 'gem',
      name: 'Queen',
      points: '500 pts',
      description: 'Supports the Police with subtle hints',
      gradient: 'from-pink-400 to-purple-500'
    },
    {
      icon: 'shield',
      name: 'Police',
      points: '300 pts',
      description: 'Investigates and arrests the Thief',
      gradient: 'from-blue-400 to-cyan-500'
    },
    {
      icon: 'mask',
      name: 'Thief',
      points: '300 pts',
      description: 'Hides in plain sight and avoids capture',
      gradient: 'from-gray-400 to-slate-600'
    }
  ]

  return (
    <div className="hero-page">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content-container">
          <div className="hero-content">
            {/* Main Title */}
            <Motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="main-title">
                <span className="title-gradient-1">Guess the</span>
                <br />
                <span className="title-gradient-2">Thief</span>
              </h1>
            </Motion.div>

            {/* Subtitle */}
            <Motion.p
              className="subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              The ultimate social deduction game. <Icon name="mask" /> Outsmart your friends, uncover secrets, and
              claim victory in this thrilling 4-player multiplayer experience.
            </Motion.p>

            {/* CTA Buttons */}
            <Motion.div
              className="cta-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Motion.button
                onClick={handlePlayClick}
                className="cta-button-play"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <PlayIcon className="icon-sm" />
                <span>{username ? 'Continue Playing' : 'Start Playing'}</span>
                <ArrowRightIcon className="icon-xs arrow-icon" />
              </Motion.button>

              {username && (
                <Motion.div
                  className="welcome-message"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  Welcome back, <span className="username-text">{username}</span>! 
                </Motion.div>
              )}
            </Motion.div>

            {/* Stats */}
            <Motion.div
              className="stats-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {[
                { number: '4', label: 'Players' },
                { number: '10', label: 'Rounds' },
                { number: '∞', label: 'Fun' },
                { number: '', icon: 'trophy', label: 'Winner' }
              ].map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.icon ? <Icon name={stat.icon} /> : stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </Motion.div>
          </div>
        </div>
      </div>

      {/* Roles Section */}
      <div className="roles-section">
        <div className="section-container">
          <Motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              Choose Your <span className="title-gradient-1">Destiny</span>
            </h2>
            <p className="section-subtitle">
              Each role has unique abilities and scoring opportunities. Master them all!
            </p>
          </Motion.div>

          <div className="roles-grid">
            {roles.map((role, index) => (
              <Motion.div
                key={role.name}
                className="role-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="role-card-content">
                  <div className="role-emoji"><Icon name={role.icon} /></div>
                  <h3 className="role-name">{role.name}</h3>
                  <div className={`role-points ${role.name.toLowerCase()}`}>{role.points}</div>
                  <p className="role-description">{role.description}</p>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <div className="section-container">
          <Motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">
              Why You'll <span className="title-gradient-1">Love It</span>
            </h2>
            <p className="section-subtitle">
              Built with modern technology for the ultimate gaming experience
            </p>
          </Motion.div>

          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Motion.div
                  key={index}
                  className="feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Icon className="feature-icon" />
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </Motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Username Section */}
      {!username && (
        <div id="username-section" className="username-section">
          <div className="username-container">
            <Motion.div
              className="username-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="section-header">
                <h2 className="section-title-sm">Ready to Play?</h2>
                <p className="section-subtitle">Enter your username to get started</p>
              </div>

              <form onSubmit={handleUsernameSubmit} className="username-form">
                <div>
                  <input
                    type="text"
                    placeholder="Your username..."
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    disabled={isSubmitting}
                    maxLength={20}
                    className="username-input"
                  />
                </div>

                <Motion.button
                  type="submit"
                  disabled={isSubmitting || !usernameInput.trim()}
                  className="cta-button-form"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <PlayIcon className="icon-sm" />
                  <span>{isSubmitting ? 'Setting up...' : 'Start Playing'}</span>
                </Motion.button>
              </form>
            </Motion.div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HeroPage 