import './button.css'

export function CustomButton({ 
  children, 
  variant, 
  ...props 
}) {
  return (
    <button 
      className={variant}
      {...props}
    >
      {children}
    </button>
  )
}