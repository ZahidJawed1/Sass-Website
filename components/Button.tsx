import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
}

export default function Button({ 
  children, 
  href, 
  variant = 'primary', 
  className = '',
  onClick 
}: ButtonProps) {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-block text-center'
  
  const variantClasses = {
    primary: 'bg-electric-blue text-dark-black hover:bg-electric-blue/80 hover:glow-effect',
    secondary: 'bg-soft-gold text-dark-black hover:bg-soft-gold/80 hover:glow-effect-gold',
    outline: 'border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-dark-black'
  }

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

