import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import Card from '@/components/Card'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-dark-black via-charcoal to-dark-black">
          <div className="container mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
              Transform Your Business with
              <span className="block text-gradient mt-2">Premium SaaS</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto animate-slide-up">
              The ultimate solution for modern teams. Powerful, intuitive, and designed to scale with your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              <Button href="/contact" variant="primary" className="w-full sm:w-auto">
                Start Free Trial
              </Button>
              <Button href="/contact" variant="outline" className="w-full sm:w-auto">
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-charcoal border-y border-gray-800">
          <div className="container mx-auto">
            <p className="text-center text-gray-400 mb-8 text-sm uppercase tracking-wider">
              Trusted by leading companies
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              {['TechCorp', 'InnovateCo', 'FutureSys', 'NextGen'].map((company, index) => (
                <div key={index} className="text-center text-2xl font-bold text-gray-600">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-black">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                Everything You Need to <span className="text-gradient">Succeed</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Powerful features designed to help your team work smarter, not harder.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: '⚡',
                  title: 'Lightning Fast',
                  description: 'Built for speed with cutting-edge technology that delivers instant results.'
                },
                {
                  icon: '🔒',
                  title: 'Secure & Reliable',
                  description: 'Enterprise-grade security with 99.9% uptime guarantee for peace of mind.'
                },
                {
                  icon: '📊',
                  title: 'Advanced Analytics',
                  description: 'Real-time insights and comprehensive reports to drive data-driven decisions.'
                },
                {
                  icon: '🚀',
                  title: 'Scalable Infrastructure',
                  description: 'Grows with your business from startup to enterprise without missing a beat.'
                },
                {
                  icon: '🎨',
                  title: 'Beautiful Design',
                  description: 'Intuitive interface that your team will love to use every single day.'
                },
                {
                  icon: '💬',
                  title: '24/7 Support',
                  description: 'Dedicated support team ready to help you succeed whenever you need them.'
                }
              ].map((feature, index) => (
                <Card key={index} className="text-center">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-electric-blue/10 via-charcoal to-soft-gold/10">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Join thousands of companies already using our platform to transform their business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary">
                Start Free Trial
              </Button>
              <Button href="/pricing" variant="secondary">
                View Pricing
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

