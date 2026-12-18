import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

export default function Button({
  children, to, href, variant = 'primary', withArrow = false, className = '', ...rest
}) {
  const base = variant === 'ghost' ? 'btn-ghost' : 'btn-primary'
  const content = (
    <>
      {children}
      {withArrow && <FiArrowRight aria-hidden className="text-base" />}
    </>
  )
  const cls = `${base} ${className}`

  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button className={cls} {...rest}>{content}</button>
}