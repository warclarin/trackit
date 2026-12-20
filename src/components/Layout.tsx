import { cn } from '@/lib/utils'
import { NavLink, Outlet } from 'react-router'

function Layout() {
  const activeClassName = ({ isActive }: { isActive: boolean }) =>
    cn('px-2 py-1', isActive && 'font-bold underline')
  return (
    <>
      <nav>
        <NavLink to="/" className={activeClassName}>
          Applications
        </NavLink>

        <NavLink to="/board" className={activeClassName}>
          Board
        </NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export default Layout
