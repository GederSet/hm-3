import cn from 'classnames'
import { Link, useMatch } from 'react-router'
import s from './CustomLink.module.scss'

export type CustomLinkProps = {
  to: string
  className?: string
  activeClassName?: string
  children: React.ReactNode
  onClick?: () => void
}

const CustomLink: React.FC<CustomLinkProps> = ({
  to,
  children,
  className,
  activeClassName,
  ...props
}) => {
  const active = useMatch(to)

  return (
    <Link
      to={to}
      className={cn(s['custom-link'], active && activeClassName, className)}
      {...props}
    >
      {children}
    </Link>
  )
}

export default CustomLink
