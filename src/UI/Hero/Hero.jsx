import React, { useEffect, useState } from 'react'
import img1 from "../../assets/image copy.png"
import img2 from "../../assets/lisiy.png"
import img3 from "../../assets/shkyola.png"
import "./Hero.css"
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const images = [img1, img2, img3]

function Hero() {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState(null)

    const isToken = useSelector(state => state.auth.token)
    console.log(isToken);
    
  const navigate = useNavigate()

  useEffect(() => {
    const interval = setInterval(() => {
      setPrev(current)
      setCurrent(c => (c + 1) % images.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [current])

  return (
    <section className="hero" style={isToken ? {height: "600px"} : {height: "100vh"}}>
      {prev !== null && (
        <div 
          className="hero__big hero__prev"
          style={{ backgroundImage: `url(${images[prev]})` }}
        />
      )}
      <div 
        key={current}
        className="hero__big hero__current"
        style={{ backgroundImage: `url(${images[current]})` }}
      />
      <div className="hero__info">
        {isToken ? <>
        <h2 className="hero__title">Welcome To PDP School Achievements</h2>
        <p className="hero__subtitle">Disvocer the best way to learn and grow with our innovative approach to education</p>
        </> : <>
        <h2 className="hero__title">Login to account for new content</h2>
        <p className="hero__subtitle">Register to account for get new content or login if you already have account</p>
        <div className="hero__buttons">
          <button className="hero__register" onClick={()=> navigate("/register")}>Register</button>
        <button className="hero__login" onClick={()=> navigate("/login")}>Login</button>
        </div>
          </>}
      </div>
    </section>
  )
}

export default Hero