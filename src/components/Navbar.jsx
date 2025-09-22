import { NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/react.svg'

const Navbar = () => {

  const navigate = useNavigate();

  return (
    <div className='navbar'>
      <img src={logo} alt="" />
      <ul>
        <NavLink to={'/'}><li>Home</li></NavLink>
        <NavLink to={'/about'}><li>About</li></NavLink>
        <NavLink to={'/contact'}><li>Contact</li></NavLink>
        <NavLink to={'/product'}><li>Products</li></NavLink>
        <NavLink to={'/jobs'}><li>Jobs</li></NavLink>
      </ul>
      <button onClick={()=>navigate('/about', {replace:true})}>Get Started</button>
    </div>
  )
}

export default Navbar;
