import React from 'react'
import "./Header.css"
import img from "../../assets/image.png"
import night from "../../assets/night.png"
import day from "../../assets/day.png"
import { useDispatch, useSelector } from 'react-redux'
import { logout, toggleTheme } from '../../App/features/authSlice'
import { useNavigate } from 'react-router-dom'

function Header() {
  const dispatch = useDispatch()
  const isDark = useSelector(state => state.auth.isDark)
  const navigate = useNavigate()
    const isToken = useSelector(state => state.auth.token)

  const handleToggle = () => {
    dispatch(toggleTheme())
  }

  return (
    <header className={`header ${isDark ? 'dark' : ''}`}>
      <div className="container">
        <div className="header__wrapper">
          <img src={img} alt="" className="header__logo" onClick={()=> isToken ? navigate("/public") : navigate("/")}/>
          <ul className="header__menu">
            <li className="header__item"><a href="" onClick={()=> navigate("/public ")} className={`header__link ${isDark ? 'dark' : ''}`}>Home</a></li>
            <li className="header__item"><a href="" className={`header__link ${isDark ? 'dark' : ''}`}>Last News</a></li>
            <li className="header__item"><a href="" className={`header__link ${isDark ? 'dark' : ''}`}>Top Students</a></li>
            <li className="header__item"><a href="" className={`header__link ${isDark ? 'dark' : ''}`}>Location & Prices</a></li>
            <li className="header__item"><a href="" className={`header__link ${isDark ? 'dark' : ''}`}>Contact Us</a></li>
            <li className="header__item"><a href="" className={`header__link ${isDark ? 'dark' : ''}`}>About Us</a></li>
          </ul>
          <div className="header__right">
            <div className="header__switch" onClick={handleToggle}>
              <div className={`switch__track ${isDark ? 'dark' : ''}`}>
                <div className={`switch__thumb ${isDark ? 'dark' : ''}`}>
                  {isDark? <i class="bi bi-moon-fill"></i> : <i class="bi bi-brightness-high"></i>}
                </div>
              </div>
            </div>
           {isToken ? <>
           <i className={`bi bi-person-circle ${isDark ? 'dark' : ''}`}  onClick={()=> navigate("/profile")}></i>
           <button className="logout" onClick={() => dispatch(logout())}>Log out</button>
           </> : 
           <>
            <button className="header__login" onClick={() => navigate('/login')}>Login</button>
            <button className="header__register" onClick={() => navigate('/register')}>Register</button>
            </>}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header