import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import './Pages/nav.css'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

function App() {

  let status=localStorage.getItem("islogeedin");
  let nav=useNavigate()

  function logout(){
    localStorage.removeItem("islogeedin")
    nav("/login");
  }
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
         <NavLink to="/cart">Cart</NavLink>
         {status ? <button  onClick={logout}>Logout</button>:<NavLink to='/login'>Login</NavLink>}

         {status && <AccountCircleOutlinedIcon onClick={()=>{nav('/profile')}}   /> }
      </nav>

      <Outlet />
    </>
  )
}

export default App