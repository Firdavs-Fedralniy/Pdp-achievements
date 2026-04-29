import { useEffect, useRef, useState } from 'react'
import img from "../../assets/image.png"
import "./Login.css"
import { useNavigate } from 'react-router-dom'
import night from "../../assets/night.png"
import day from "../../assets/day.png"
import { useDispatch, useSelector } from 'react-redux'
import { setCredentials, toggleTheme } from '../../App/features/authSlice'
import { useLazyCheckUserQuery, useLogInMutation } from '../../App/services/authApi'

function Login() {
  const navigate = useNavigate()
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)
  const dispatch = useDispatch()
  const isDark = useSelector(state => state.auth.isDark)
    const [formData,setFormData] = useState({
      email: "",
      password: "",
    })
  const [login,{isLoading}] = useLogInMutation()
 const [checkUser] = useLazyCheckUserQuery()
   const isToken = useSelector(state => state.auth.token)


  

  

  useEffect(() => {
    if (vantaRef.current && window.VANTA) {
      vantaEffect.current = window.VANTA.NET({
        el: vantaRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        color: 0x3fa4ff,
        backgroundColor: isDark ? 0x0a0a1a : 0xffffff,
        points: 10.00,
        maxDistance: 20.00,
        spacing: 15.00,
        showDots: true
      })
    }
    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy()
    }
  }, [])

  const handleToggle = () => {
    dispatch(toggleTheme())
    if (vantaEffect.current) {
      vantaEffect.current.setOptions({
        backgroundColor: !isDark ? 0x0a0a1a : 0xffffff
      })
    }
  }


 async function hundleSubmit(e){
  e.preventDefault()
  try{
    const res = await login(formData).unwrap()
       const profile = await checkUser(res.user.id).unwrap()
    console.log(res);
    dispatch(setCredentials({
      token: res.access_token,
      userId: res.user.id,
        role: profile[0].role
    }))
    
   
      console.log(profile[0].role);
      
    
        if(profile[0].role == "student"){
        navigate("/public")
      }else if(profile[0].role == "admin"){
        navigate("/private")
      }
 
      
    
    
  }catch(err){
    console.log(err)
  }
  }

  function hundleChange(e){
    const {name,value} = e.target
    setFormData((state)=>({
      ...state,
      [name]: value,
    }))
  }

  return (
    <>
      <div className="login__switch" onClick={handleToggle}>
        <div className={`switch__track ${isDark ? 'dark' : ''}`}>
          <div className={`switch__thumb ${isDark ? 'dark' : ''}`}>
            <img src={isDark ? night : day} alt="" className="switch__icon" />
          </div>
        </div>
      </div>

      <div className="login__wrapper" ref={vantaRef}>
        <div className={`login__card ${isDark ? 'dark' : ''}`}>
          <div className="login__title">
            <img src={img} alt="" className="login__logo" onClick={()=> isToken ? navigate("/public") : navigate("/")}/>
            <h2>Pdp School</h2>
            <p>Welcome back! Please login to your account.</p>
          </div>
          <div className="login__info">
            <form className="login__form" onSubmit={(e)=> hundleSubmit(e)}>
              <input type="text" name='email' placeholder='Email' className='login__input' onChange={(e)=> hundleChange(e) } />
              <input type="password" name='password' placeholder='Password' className='login__input' onChange={(e)=> hundleChange(e)} />
              <button type='submit' className='login__button'>{isLoading? "Login..." : "Login"}</button>
            </form>
            <p className="login__reg">
              Don't have an account?{' '}
              <a onClick={() => navigate("/register")} className='toreg'>Register</a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login