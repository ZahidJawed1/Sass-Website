interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = true }: CardProps) {
  const hoverClasses = hover 
    ? 'hover:border-electric-blue/50 hover:shadow-lg hover:shadow-electric-blue/20 transition-all duration-300' 
    : ''
  
  return (
    <div className={`bg-charcoal border border-gray-800 rounded-xl p-6 ${hoverClasses} ${className}`}>
      {children}
    </div>
  )
}

