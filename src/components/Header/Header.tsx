import cn from 'classnames'
import CustomLink from 'components/CustomLink'
import BasketIcon from 'components/icons/BasketIcon'
import LogoIcon from 'components/icons/Logo'
import LogoutIcon from 'components/icons/LogoutIcon'
import UserIcon from 'components/icons/UserIcon'
import { routes } from 'config/routes/routesMask'
import { observer } from 'mobx-react-lite'
import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import rootStore from 'store/RootStore'
import s from './Header.module.scss'

const menuItems = [
  { label: 'Products', to: routes.main.mask },
  { label: 'Categories', to: routes.categories.mask },
  { label: 'About us', to: routes.aboutUs.mask },
]

const Header: React.FC = () => {
  const [isMenuActive, setIsMenuActive] = useState(false)
  const navigate = useNavigate()

  const toggleMenu = useCallback(() => {
    setIsMenuActive((prev) => !prev)
  }, [])

  const closeMenu = useCallback(() => {
    setIsMenuActive(false)
  }, [])

  useEffect(() => {
    if (isMenuActive) {
      document.body.classList.add('_lock')
    } else {
      document.body.classList.remove('_lock')
    }
    return () => document.body.classList.remove('_lock')
  }, [isMenuActive])

  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to log out?')
    if (!confirmed) return

    rootStore.auth.logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className={s.header}>
      <div className={s.header__container}>
        <div className={s.header__logo}>
          <Link to={routes.main.mask}>
            <LogoIcon width={131} height={42} />
          </Link>
        </div>
        <nav
          className={cn(s.header__menu, s.menu, {
            [s._active]: isMenuActive,
          })}
        >
          <ul className={s.menu__list}>
            {menuItems.map((item) => (
              <li key={item.to} className={s.menu__item}>
                <CustomLink
                  className={s.menu__link}
                  activeClassName={s.menu__link_active}
                  to={item.to}
                  onClick={closeMenu}
                >
                  <div>{item.label}</div>
                </CustomLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.header__rows}>
          <Link
            className={s.header__cart}
            to={routes.basket.mask}
            onClick={closeMenu}
          >
            {rootStore.cart.totalCount > 0 && (
              <span className={s.header__count}>
                {rootStore.cart.totalCount}
              </span>
            )}
            <BasketIcon width={30} height={30} />
          </Link>
          {rootStore.auth.isAuthenticated ? (
            <div className={s.header__logout} onClick={handleLogout}>
              <LogoutIcon width={30} height={30} />
            </div>
          ) : (
            <Link to={routes.login.mask} onClick={closeMenu}>
              <UserIcon width={30} height={30} />
            </Link>
          )}
          <div
            className={cn(s['header__menu-burger'], s['menu-burger'], {
              [s._active]: isMenuActive,
            })}
            onClick={toggleMenu}
          >
            <span className={s['menu-burger__line']}></span>
            <span className={s['menu-burger__line']}></span>
            <span className={s['menu-burger__line']}></span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default observer(Header)
