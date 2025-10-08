'use client';

import { ArrowRight, Globe, Shield, Zap, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-8 h-8 ghana-gradient rounded-full mr-2 flex items-center justify-center">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-2xl font-semibold text-slate-900">
                Lokalize
              </h1>
            </div>
            <div className="flex items-center gap-6">
              <a href="#features" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-gray-700 hover:text-green-600 font-medium transition-colors">
                Pricing
              </a>
              <button
                onClick={onStart}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm text-sm"
              >
                Try Demo
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 hero-gradient overflow-hidden">
        {/* Subtle flowing background elements */}
        {/* Left side floating elements */}
        <div className="absolute top-20 left-8 w-6 h-6 bg-green-300/20 rounded-full animate-pulse" style={{animationDuration: '2s'}}></div>
        <div className="absolute top-44 left-12 w-4 h-4 bg-yellow-300/30 rounded-full animate-pulse" style={{animationDelay: '1s', animationDuration: '3s'}}></div>
        {/* Animated floating orbs */}
        <div className="absolute top-10 right-10 w-4 h-4 bg-green-400/40 rounded-full animate-bounce" style={{animationDelay: '0s', animationDuration: '3s'}}></div>
        <div className="absolute top-32 right-20 w-3 h-3 bg-yellow-400/60 rounded-full animate-bounce" style={{animationDelay: '1s', animationDuration: '2.5s'}}></div>
        <div className="absolute top-56 right-16 w-5 h-5 bg-red-400/30 rounded-full animate-bounce" style={{animationDelay: '0.5s', animationDuration: '4s'}}></div>
        
        {/* Top gradient stripe */}
        <div className="absolute top-0 left-0 w-full h-1 ghana-stripe"></div>
        
        {/* Minimal floating elements */}
        <div className="absolute top-32 left-12 w-20 h-20 bg-green-100/30 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-16 w-24 h-24 bg-yellow-100/25 rounded-full blur-xl"></div>
        <div className="absolute bottom-32 left-1/4 w-18 h-18 bg-red-100/20 rounded-full blur-xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">
              Cultural Intelligence for
              <span className="text-green-600"> Global Advertising</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Validate and adapt your marketing content for USA, Saudi Arabia, and Ghana markets. 
              Prevent cultural missteps with AI-powered analysis and localization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium text-lg transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                Analyze Your Content
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium text-lg hover:border-yellow-500 hover:text-yellow-600 transition-all">
                View Demo
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-red-600">€129M+</div>
              <div className="text-gray-600 mt-2">Prevented losses</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-600">73%</div>
              <div className="text-gray-600 mt-2">Ad failure rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">3x</div>
              <div className="text-gray-600 mt-2">Higher engagement</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-12 section-gradient overflow-hidden border-t border-gray-200">
        {/* Top gradient stripe */}
        <div className="absolute top-0 left-0 w-full h-2 ghana-stripe"></div>
        
        {/* Floating blur orbs */}
        <div className="absolute top-16 right-8 w-24 h-24 blur-orb-green rounded-full"></div>
        <div className="absolute bottom-24 left-12 w-32 h-32 blur-orb-yellow rounded-full"></div>
        <div className="absolute top-32 left-1/3 w-28 h-28 blur-orb-red rounded-full"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Enterprise-Grade Cultural Validation
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white/95 backdrop-blur-sm p-4 rounded-lg border border-white/50 card-hover shadow-lg"
            >
              <Shield className="h-8 w-8 text-red-600 mb-3" />
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Cultural Validation
              </h4>
              <p className="text-sm text-gray-600">
                Real-time scoring based on Hofstede research, government guidelines, and verified case studies.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white/95 backdrop-blur-sm p-4 rounded-lg border border-white/50 card-hover shadow-lg"
            >
              <Zap className="h-8 w-8 text-yellow-600 mb-3" />
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                AI Generation
              </h4>
              <p className="text-sm text-gray-600">
                Generate culturally-adapted content with AWS Bedrock and professional translation via Amazon Translate.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white/95 backdrop-blur-sm p-4 rounded-lg border border-white/50 card-hover shadow-lg"
            >
              <TrendingUp className="h-8 w-8 text-green-600 mb-3" />
              <h4 className="text-lg font-semibold text-slate-900 mb-2">
                Market Intelligence
              </h4>
              <p className="text-sm text-gray-600">
                Deep insights for USA, Saudi Arabia, and Ghana with specific cultural recommendations.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Target Markets */}
      <section id="markets" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">
            Supported Markets
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-8 rounded-xl border border-gray-200 card-hover">
              <div className="text-6xl mb-4">🇺🇸</div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">United States</h4>
              <p className="text-gray-600 mb-4">$368.5B fashion market</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Individualism focus</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Sustainability priority</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Diversity required</span>
                </li>
              </ul>
            </div>
            <div className="text-center bg-white p-8 rounded-xl border border-gray-200 card-hover">
              <div className="text-6xl mb-4">🇸🇦</div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">Saudi Arabia</h4>
              <p className="text-gray-600 mb-4">$12.3B fashion market</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Modesty requirements</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Luxury positioning</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Gender-specific needs</span>
                </li>
              </ul>
            </div>
            <div className="text-center bg-white p-8 rounded-xl border border-gray-200 card-hover">
              <div className="text-6xl mb-4">🇬🇭</div>
              <h4 className="text-xl font-semibold text-slate-900 mb-2">Ghana</h4>
              <p className="text-gray-600 mb-4">$1.8B fashion market</p>
              <ul className="space-y-2 text-left">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Community values</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Heritage pride</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-sm text-gray-600">Elder respect</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-20 bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 overflow-hidden">
        {/* Top gradient stripe */}
        <div className="absolute top-0 left-0 w-full h-2 ghana-stripe"></div>
        
        {/* Subtle background elements */}
        <div className="absolute top-16 right-16 w-32 h-32 bg-blue-100/30 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-12 w-28 h-28 bg-slate-100/40 rounded-full blur-2xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-center text-slate-900 mb-16">
            How It Works
          </h3>
          <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            Our AI-powered platform analyzes your content across cultural dimensions and generates locally-adapted versions that resonate with your target markets.
          </p>
          
          {/* Flow Diagram */}
          <div className="relative mb-16">
            <div className="grid md:grid-cols-4 gap-8 relative">
              {[
                { 
                  step: 1, 
                  title: 'Upload Content', 
                  desc: 'Submit your marketing materials, images, or campaign ideas through our intuitive interface',
                  icon: '📄',
                  color: 'bg-red-500'
                },
                { 
                  step: 2, 
                  title: 'Select Markets', 
                  desc: 'Choose target markets: USA, Saudi Arabia, or Ghana with specific cultural preferences',
                  icon: '🌍',
                  color: 'bg-yellow-500'
                },
                { 
                  step: 3, 
                  title: 'AI Analysis', 
                  desc: 'Advanced algorithms analyze cultural fit using Hofstede research and local guidelines',
                  icon: '🤖',
                  color: 'bg-green-500'
                },
                { 
                  step: 4, 
                  title: 'Get Results', 
                  desc: 'Download culturally-adapted content with detailed insights and recommendations',
                  icon: '📊',
                  color: 'bg-blue-500'
                }
              ].map(({ step, title, desc, icon, color }, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: step * 0.15 }}
                  className="relative"
                >
                  {/* Flow arrow */}
                  {index < 3 && (
                    <div className="hidden md:block absolute top-6 -right-4 z-10">
                      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  )}
                  
                  <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 h-full card-hover">
                    <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center text-2xl mb-4 mx-auto`}>
                      {icon}
                    </div>
                    <div className={`w-8 h-8 ${color} rounded-full flex items-center justify-center text-white text-sm font-bold mb-4 mx-auto`}>
                      {step}
                    </div>
                    <h4 className="text-lg font-semibold text-slate-900 mb-3 text-center">{title}</h4>
                    <p className="text-sm text-gray-600 text-center">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Technical Process Flow */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-white/50 shadow-lg">
            <h4 className="text-2xl font-semibold text-slate-900 mb-6 text-center">Under the Hood</h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🧠</span>
                </div>
                <h5 className="font-semibold text-slate-900 mb-2">Cultural AI Engine</h5>
                <p className="text-sm text-gray-600">Advanced NLP models trained on cultural datasets from each target market</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">📈</span>
                </div>
                <h5 className="font-semibold text-slate-900 mb-2">Scoring Algorithm</h5>
                <p className="text-sm text-gray-600">Real-time compatibility scoring based on 50+ cultural dimensions</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-2xl">🎯</span>
                </div>
                <h5 className="font-semibold text-slate-900 mb-2">Content Generation</h5>
                <p className="text-sm text-gray-600">AWS Bedrock integration for culturally-aware content adaptation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section id="pricing" className="relative py-20 bg-white overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-1 ghana-stripe"></div>
        <div className="absolute top-20 left-8 w-24 h-24 bg-green-100/40 rounded-full blur-xl"></div>
        <div className="absolute bottom-16 right-12 w-32 h-32 bg-yellow-100/30 rounded-full blur-xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Plan</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From startups testing new markets to enterprises scaling globally, we have the right solution for your cultural intelligence needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg card-hover relative"
            >
              <div className="text-center">
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Starter</h4>
                <p className="text-gray-600 mb-6">Perfect for small businesses testing new markets</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">$49</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">5 content analyses per month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">3 target markets (US, SA, GH)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Basic cultural insights</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Email support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Export to PDF/JSON</span>
                  </li>
                </ul>
                <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors">
                  Get Started
                </button>
              </div>
            </motion.div>

            {/* Professional Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-8 shadow-xl card-hover relative transform scale-105"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-yellow-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-bold text-white mb-2">Professional</h4>
                <p className="text-green-100 mb-6">Ideal for growing businesses and agencies</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">$149</span>
                  <span className="text-green-100">/month</span>
                </div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-200" />
                    <span className="text-sm text-white">25 content analyses per month</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-200" />
                    <span className="text-sm text-white">All target markets + custom</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-200" />
                    <span className="text-sm text-white">Advanced cultural analytics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-200" />
                    <span className="text-sm text-white">Priority support</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-200" />
                    <span className="text-sm text-white">API access</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-200" />
                    <span className="text-sm text-white">Team collaboration</span>
                  </li>
                </ul>
                <button className="w-full bg-white text-green-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Start Free Trial
                </button>
              </div>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border-2 border-gray-200 p-8 shadow-lg card-hover relative"
            >
              <div className="text-center">
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Enterprise</h4>
                <p className="text-gray-600 mb-6">Custom solutions for large organizations</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-slate-900">Custom</span>
                </div>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Unlimited analyses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Custom market research</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">White-label solutions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Dedicated account manager</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">Custom integrations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="text-sm text-gray-700">On-premise deployment</span>
                  </li>
                </ul>
                <button className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                  Contact Sales
                </button>
              </div>
            </motion.div>
          </div>
          
          {/* Additional Options */}
          <div className="mt-16 text-center">
            <h4 className="text-2xl font-semibold text-slate-900 mb-8">Add-On Services</h4>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Cultural Consulting</h5>
                    <p className="text-sm text-gray-600">Expert review and strategy sessions</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-slate-900">$199<span className="text-sm font-normal text-gray-600">/hour</span></p>
              </div>
              
              <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎨</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Creative Services</h5>
                    <p className="text-sm text-gray-600">Professional content creation and design</p>
                  </div>
                </div>
                <p className="text-2xl font-bold text-slate-900">$49<span className="text-sm font-normal text-gray-600">/asset</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-br from-green-600 via-green-700 to-green-800 py-12 overflow-hidden">
        {/* Top gradient stripe */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 opacity-60"></div>
        
        {/* Floating orbs */}
        <div className="absolute top-4 left-8 w-16 h-16 bg-white/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-4 right-8 w-20 h-20 bg-white/5 rounded-full blur-xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 ghana-gradient rounded-full mr-2 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">Lokalize</h3>
              </div>
              <p className="text-gray-300 text-sm">
                AI-powered cultural intelligence for global advertising success.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-gray-300 hover:text-white text-sm transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="text-gray-300 hover:text-white text-sm transition-colors">How It Works</a></li>
                <li><a href="#markets" className="text-gray-300 hover:text-white text-sm transition-colors">Supported Markets</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Documentation</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center">
            <p className="text-gray-300 text-sm">
              © 2025 Lokalize. All rights reserved. Powered by Bedrock Shinobis Team.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}