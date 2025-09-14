import cn from 'classnames'
import CustomLink from 'components/CustomLink'
import BasketIcon from 'components/icons/BasketIcon'
import LogoIcon from 'components/icons/Logo'
import UserIcon from 'components/icons/UserIcon'
import { routes } from 'config/routes/routesMask'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import s from './Header.module.scss'

const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false)

  const toggleMenu = () => setIsMenuActive((prev) => !prev)
  const closeMenu = () => setIsMenuActive(false)

  useEffect(() => {
    if (isMenuActive) {
      document.body.classList.add('_lock')
    } else {
      document.body.classList.remove('_lock')
    }
    return () => document.body.classList.remove('_lock')
  }, [isMenuActive])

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
            <li className={s.menu__item}>
              <CustomLink
                className={s.menu__link}
                activeClassName={s.menu__link_active}
                to={routes.main.mask}
                onClick={closeMenu}
              >
                <div>Products</div>
              </CustomLink>
            </li>
            <li className={s.menu__item}>
              <CustomLink
                className={s.menu__link}
                activeClassName={s.menu__link_active}
                to={routes.categories.mask}
                onClick={closeMenu}
              >
                <div>Categories</div>
              </CustomLink>
            </li>
            <li className={s.menu__item}>
              <CustomLink
                className={s.menu__link}
                activeClassName={s.menu__link_active}
                to={routes.aboutUs.mask}
                onClick={closeMenu}
              >
                <div>About us</div>
              </CustomLink>
            </li>
          </ul>
        </nav>

        <div className={s.header__rows}>
          <Link to={routes.basket.mask} onClick={closeMenu}>
            <BasketIcon width={30} height={30} />
          </Link>
          <Link to={routes.login.mask} onClick={closeMenu}>
            <UserIcon width={30} height={30} />
          </Link>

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

export default Header
