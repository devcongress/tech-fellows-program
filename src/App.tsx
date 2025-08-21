import React, { useState } from 'react';
import { ChevronRight, Users, Target, Clock, Shield, CheckCircle, Mail, ArrowRight, Zap, BookOpen, TrendingUp, Heart } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    companyName: '',
    yourName: '',
    email: '',
    website: '',
    expertise: '',
    challenge: '',
    timeline: '',
    additional: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, you'd send this to a backend service
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We\'ll get back to you soon.');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img 
                src="assets/devcongress.png" 
                alt="DevCongress Logo" 
                className="h-8"
              />
              <span className="text-xl font-bold text-gray-900">/ Technical Fellows</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">How It Works</a>
              <a href="#benefits" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">Benefits</a>
              <a href="#become-fellow" className="text-gray-600 hover:text-gray-900 transition-colors duration-200">Become a Fellow</a>
              <a href="#interest-form" className="bg-yellow-400 text-black px-6 py-2 rounded-lg hover:bg-yellow-500 transition-colors duration-200 font-medium">
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-100 text-gray-800 text-sm font-medium mb-8">
              <Zap className="w-4 h-4 mr-2" />
              Connecting startups with top technical experience
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Access the Knowledge Your
              <span className="text-yellow-500 block">Startup Needs to Scale</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your startup has big ideas, but sometimes you need an expert eye to help you execute them right. 
              Our Technical Fellows program connects you with seasoned developers from leading companies.
            </p>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 max-w-2xl mx-auto mb-10">
              <p className="text-lg font-semibold text-gray-800">
                <Heart className="w-5 h-5 inline mr-2 text-yellow-600" />
                The best part? You decide what's fair to pay. No inflated consultant rates, no hidden fees.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#interest-form" className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-500 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center">
                Request a Technical Fellow
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a href="#how-it-works" className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-gray-400 hover:text-gray-900 transition-all duration-200 flex items-center justify-center">
                Learn How It Works
                <ChevronRight className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Simple process, powerful results</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md transition-shadow duration-200 border border-gray-200">
                <Target className="w-8 h-8 text-gray-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Tell us what you need</h3>
              <p className="text-gray-600 leading-relaxed">
                Share your technical challenges - whether it's architecture decisions, code reviews, scaling issues, or just getting unstuck.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md transition-shadow duration-200 border border-gray-200">
                <Users className="w-8 h-8 text-gray-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">We match you with the right expert</h3>
              <p className="text-gray-600 leading-relaxed">
                Our community includes developers from top companies who've solved problems just like yours.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md transition-shadow duration-200 border border-gray-200">
                <Shield className="w-8 h-8 text-gray-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Interview and negotiate directly</h3>
              <p className="text-gray-600 leading-relaxed">
                Run your own interview process and agree on compensation that works for both of you.
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-md transition-shadow duration-200 border border-gray-200">
                <CheckCircle className="w-8 h-8 text-gray-700" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Get expert guidance</h3>
              <p className="text-gray-600 leading-relaxed">
                Work with your Technical Fellow as an in-house expert to bridge your skill gaps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Startups Love This Program</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Real value, real results</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <BookOpen className="w-6 h-6 text-gray-700" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Real expertise, not theoretical advice</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our Technical Fellows are actively building and shipping products at scale. They bring practical, battle-tested knowledge.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-gray-700" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">You're in control</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Set your own budget, run your own interviews, and work directly with the expert you choose.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-gray-700" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast access to senior talent</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Skip the months-long hiring process. Get connected with experienced developers who can start helping immediately.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-gray-700" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Knowledge transfer that sticks</h3>
                  <p className="text-gray-600 leading-relaxed">
                    This isn't just consulting - it's mentorship that builds your team's capabilities long-term.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Fellows Bring */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Technical Fellows Bring</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our Technical Fellows are experienced developers currently working at established companies who want to share their expertise with the local startup ecosystem.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold text-gray-900 mb-2">Real-world experience</h3>
              <p className="text-gray-600 text-sm">solving complex technical problems</p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold text-gray-900 mb-2">Fresh perspectives</h3>
              <p className="text-gray-600 text-sm">from different industries and company sizes</p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold text-gray-900 mb-2">Proven track records</h3>
              <p className="text-gray-600 text-sm">shipping products that users actually love</p>
            </div>
            
            <div className="text-center p-6 rounded-xl bg-white border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <h3 className="font-semibold text-gray-900 mb-2">Genuine interest</h3>
              <p className="text-gray-600 text-sm">in helping the next generation of companies succeed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Fellow */}
      <section id="become-fellow" className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Become a Technical Fellow?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Are you an experienced developer looking to share your knowledge with local startups? Join our Technical Fellows program and:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <div className="bg-white/10 p-4 rounded-lg mb-4 inline-block">
                <Users className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="text-gray-300">Share your expertise with the next generation of founders</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 p-4 rounded-lg mb-4 inline-block">
                <TrendingUp className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="text-gray-300">Earn additional income on flexible terms</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 p-4 rounded-lg mb-4 inline-block">
                <Heart className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="text-gray-300">Help build the local tech ecosystem</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 p-4 rounded-lg mb-4 inline-block">
                <Zap className="w-8 h-8 text-yellow-400" />
              </div>
              <p className="text-gray-300">Connect with innovative startups and interesting projects</p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-xl text-gray-300 mb-8">
              <strong>Interested?</strong> Drop us a line at hello@devcongress.org and tell us about your experience.
            </p>
            <a href="mailto:hello@devcongress.org" className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-500 transition-colors duration-200 inline-flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-yellow-400">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Ready to Find Your Technical Fellow?
          </h2>
          <p className="text-xl text-gray-800 mb-8 leading-relaxed">
            Stop struggling with technical challenges alone. Our community of experienced developers is ready to help you build something amazing.
          </p>
          <a href="#interest-form" className="bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transform hover:scale-105 transition-all duration-200 shadow-lg inline-flex items-center">
            Request a Technical Fellow
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>

      {/* Interest Form */}
      <section id="interest-form" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Interest Form</h2>
            <p className="text-xl text-gray-600">Tell us about your needs and we'll find the perfect match</p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200"
                  placeholder="Your startup name"
                />
              </div>
              
              <div>
                <label htmlFor="yourName" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="yourName"
                  name="yourName"
                  required
                  value={formData.yourName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200"
                  placeholder="Your full name"
                />
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Website
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200"
                  placeholder="https://yourcompany.com"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="expertise" className="block text-sm font-medium text-gray-700 mb-2">
                What technical expertise are you looking for? *
              </label>
              <input
                type="text"
                id="expertise"
                name="expertise"
                required
                value={formData.expertise}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200"
                placeholder="e.g., backend architecture review, mobile app optimization, database scaling, code audit"
              />
            </div>
            
            <div>
              <label htmlFor="challenge" className="block text-sm font-medium text-gray-700 mb-2">
                Describe your technical challenge *
              </label>
              <textarea
                id="challenge"
                name="challenge"
                required
                rows={4}
                value={formData.challenge}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200 resize-none"
                placeholder="The more specific you are, the better we can match you"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">Project timeline</label>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="timeline"
                    value="immediate"
                    checked={formData.timeline === 'immediate'}
                    onChange={handleInputChange}
                    className="mr-3 text-yellow-400 focus:ring-yellow-400"
                  />
                  <span className="text-gray-700">Immediate (within 2 weeks)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="timeline"
                    value="month"
                    checked={formData.timeline === 'month'}
                    onChange={handleInputChange}
                    className="mr-3 text-yellow-400 focus:ring-yellow-400"
                  />
                  <span className="text-gray-700">Within a month</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="timeline"
                    value="three-months"
                    checked={formData.timeline === 'three-months'}
                    onChange={handleInputChange}
                    className="mr-3 text-yellow-400 focus:ring-yellow-400"
                  />
                  <span className="text-gray-700">Within 3 months</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="timeline"
                    value="flexible"
                    checked={formData.timeline === 'flexible'}
                    onChange={handleInputChange}
                    className="mr-3 text-yellow-400 focus:ring-yellow-400"
                  />
                  <span className="text-gray-700">Flexible</span>
                </label>
              </div>
            </div>
            
            <div>
              <label htmlFor="additional" className="block text-sm font-medium text-gray-700 mb-2">
                Anything else we should know?
              </label>
              <textarea
                id="additional"
                name="additional"
                rows={3}
                value={formData.additional}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-colors duration-200 resize-none"
                placeholder="Any additional context or specific requirements"
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-yellow-400 text-black px-8 py-4 rounded-xl font-semibold hover:bg-yellow-500 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Submit Interest Form
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <img 
                src="/devcongress-logo.png" 
                alt="DevCongress Logo" 
                className="h-6"
              />
              <span className="text-xl font-bold">DevCongress | Technical Fellows</span>
            </div>
            
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto leading-relaxed">
              DevCongress Technical Fellows is brought to you by DevCongress - building stronger developer communities across Africa.
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-400">
              <span>Questions?</span>
              <a href="mailto:hello@devcongress.org" className="flex items-center hover:text-white transition-colors duration-200">
                <Mail className="w-4 h-4 mr-2" />
                hello@devcongress.org
              </a>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
              <p>&copy; 2024 DevCongress. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;