import cn from 'classnames'
import ArrowDownIcon from 'components/icons/ArrowDownIcon'
import { routes } from 'config/routes/routesMask'
import { Link } from 'react-router'
import s from './BackLink.module.scss'

export type BackLinkProps = {
  className?: string
}

const BackLink: React.FC<BackLinkProps> = ({ className }) => {
  return (
    <Link to={routes.main.mask} className={cn(s['back-link'], className)}>
      <ArrowDownIcon className={s['back-link__arrow']} />
      <span className={s['back-link__text']}>Назад</span>
    </Link>
  )
}

export default BackLink
