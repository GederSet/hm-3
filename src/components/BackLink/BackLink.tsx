import cn from 'classnames'
import ArrowDownIcon from 'components/icons/ArrowDownIcon'
import { useNavigate } from 'react-router'
import s from './BackLink.module.scss'

export type BackLinkProps = {
  className?: string
}

const BackLink: React.FC<BackLinkProps> = ({ className }) => {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(-1)}
      className={cn(s['back-link'], className)}
    >
      <ArrowDownIcon className={s['back-link__arrow']} />
      <span className={s['back-link__text']}>Back</span>
    </button>
  )
}

export default BackLink
