import { useEffect, useRef, useState } from 'react'
import img from "../../assets/image.png"
import "./Register.css"
import { useNavigate } from 'react-router-dom'
import night from "../../assets/night.png"
import day from "../../assets/day.png"
import { useDispatch, useSelector } from 'react-redux'
import { setCredentials, toggleTheme } from '../../App/features/authSlice'
import { useLazyCheckUserQuery, useLogInMutation, useRegisterMutation } from '../../App/services/authApi'

function Register() {
  const vantaRef = useRef(null)
  const vantaEffect = useRef(null)
  const navigate = useNavigate()
     const isToken = useSelector(state => state.auth.token)
  const dispatch = useDispatch()
  const isDark = useSelector(state => state.auth.isDark)
  const [formData,setFormData] = useState({
    username: "",
    email: "",
    password: "",
    phone:  "",
    class__name: ""

  })
  const [errorMsg,setErrorMsg] = useState()

  const[register,{isLoading,isError}] = useRegisterMutation()
  const [login,{isLoading:isLoading2,isError:isError2}] = useLogInMutation()
  const [checkUser] = useLazyCheckUserQuery()
  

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

  function hundleChange(e){
       const {name,value} = e.target
      
    setFormData((state)=>({
      ...state,
      [name]: value,
    }))
  }

  async function hundleSubmit(e){
    e.preventDefault()
    
    try{
      console.log({
  email: formData.email,
  password: formData.password,
  full_name: formData.username,
  phone: formData.phone,
  class_name: formData.class__name
})

   const res = await register({
  email: formData.email,
  password: formData.password,
  full_name: formData.username,
  phone: formData.phone,
  class_name: formData.class__name
}).unwrap()

  console.log(res);
  if(res){
   const as = await login({
    email: formData.email,     
    password: formData.password  
  }).unwrap()
        console.log(as);
        dispatch(setCredentials({
          token: as.access_token,
          userId: as.user.id
        }))
        if(as){
          const profile = await checkUser(res.user.id).unwrap()
      console.log(profile);
      
      if(profile[0].role == "student"){
        navigate("/public")
      }else if(profile[0].role == "admin"){
        navigate("/private")
      }
        }
  }
  
    }catch(err){
      console.log(err);
      setErrorMsg(err.data.msg)
      
    }
  }

  return (
    <>
      <div className="register__switch" onClick={handleToggle}>
        <div className={`switch__track ${isDark ? 'dark' : ''}`}>
          <div className={`switch__thumb ${isDark ? 'dark' : ''}`}>
            <img src={isDark ? night : day} alt="" className="switch__icon" />
          </div>
        </div>
      </div>

      <div className="register__wrapper" ref={vantaRef}>
        <div className={`register__card ${isDark ? 'dark' : ''}`}>
          <div className="register__title">
            <img src={img} alt="" className="register__logo" onClick={()=> isToken ? navigate("/public") : navigate("/")} />
            <h2>Pdp School</h2>
            <p>Create your account to get started.</p>
          </div>
          <div className="register__info">
            <form className="register__form" onSubmit={(e)=> hundleSubmit(e)}>
              <input type="text" name='username' placeholder='Username' className={`register__input ${isError ? "error" : ""}`} onChange={(e)=> hundleChange(e)} />
                            <input type="text" name='email'  placeholder='Email' className={`register__input ${isError ? "error" : ""}`} onChange={(e)=> hundleChange(e)}/>
              <input type="number" name='phone'  placeholder='Phone number' className={`register__input ${isError ? "error" : ""}`} onChange={(e)=> hundleChange(e)} />
              <input type="text" name='clas'  placeholder='Your class' className={`register__input ${isError ? "error" : ""}`} onChange={(e)=> hundleChange(e)} />
              <input type="password" name='password'  placeholder='Password' className={`register__input ${isError ? "error" : ""}`} onChange={(e)=> hundleChange(e)} />
              <button type='submit' className={`register__button ${isError ? "errorb" : ""}`}>{isLoading? "Register..." : "Register"}</button>
              <p className='error__p'>{isError ? errorMsg : ""}</p>
            </form>
            <p className="register__reg">
              Already have an account?{' '}
              <a onClick={() => navigate("/login")} className='tologin'>Login</a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register