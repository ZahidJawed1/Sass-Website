import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/Card'

export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Lightning Performance',
      description: 'Experience blazing-fast load times and seamless performance with our optimized infrastructure.',
      benefits: ['Sub-100ms response times', '99.9% uptime SLA', 'Global CDN distribution']
    },
    {
      icon: '🔐',
      title: 'Enterprise Security',
      description: 'Bank-level encryption and security protocols to keep your data safe and compliant.',
      benefits: ['SOC 2 certified', 'End-to-end encryption', 'Regular security audits']
    },
    {
      icon: '📈',
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards and reports to track performance and make informed decisions.',
      benefits: ['Real-time metrics', 'Custom reports', 'Data export capabilities']
    },
    {
      icon: '🔄',
      title: 'Seamless Integrations',
      description: 'Connect with your favorite tools and services through our extensive integration library.',
      benefits: ['100+ integrations', 'API access', 'Webhook support']
    },
    {
      icon: '👥',
      title: 'Team Collaboration',
      description: 'Work together seamlessly with built-in collaboration tools and real-time updates.',
      benefits: ['Real-time collaboration', 'Role-based permissions', 'Activity tracking']
    },
    {
      icon: '🎯',
      title: 'Custom Workflows',
      description: 'Automate repetitive tasks and create custom workflows tailored to your business needs.',
      benefits: ['Visual workflow builder', 'Automation rules', 'Scheduled tasks']
    },
    {
      icon: '📱',
      title: 'Mobile First',
      description: 'Access your workspace from anywhere with our fully responsive mobile and desktop apps.',
      benefits: ['iOS & Android apps', 'Offline mode', 'Push notifications']
    },
    {
      icon: '🌐',
      title: 'Multi-language Support',
      description: 'Break down language barriers with support for 50+ languages and regional settings.',
      benefits: ['50+ languages', 'RTL support', 'Localized content']
    },
    {
      icon: '🎨',
      title: 'Customizable Interface',
      description: 'Personalize your workspace with themes, layouts, and custom branding options.',
      benefits: ['Dark/Light themes', 'Custom branding', 'Layout options']
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-32 pb-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 mb-20">
          <div className="container mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Powerful <span className="text-gradient">Features</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to streamline your workflow, boost productivity, and achieve your business goals.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="h-full">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400 mb-4">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-sm text-gray-500 flex items-center">
                        <span className="text-electric-blue mr-2">✓</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-20 px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-r from-electric-blue/10 via-charcoal to-soft-gold/10">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Experience These Features?</h2>
            <p className="text-xl text-gray-400 mb-8">Start your free trial today and see the difference.</p>
            <a 
              href="/contact" 
              className="inline-block px-8 py-3 bg-electric-blue text-dark-black rounded-lg font-semibold hover:bg-electric-blue/80 transition-all hover:glow-effect"
            >
              Start Free Trial
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

