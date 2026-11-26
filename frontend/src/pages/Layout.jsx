import {Outlet, Link} from 'react-router-dom';

export const Layout = () => {
  return(
    <div>
      <div style={{borderBottom: '2px solid black', marginBottom: '10px'}}>
        <Link to='/'>Home</Link>
      </div>
      <Outlet />
    </div>
  )
}