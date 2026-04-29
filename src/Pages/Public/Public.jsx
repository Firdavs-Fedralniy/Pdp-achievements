import React from 'react'
import "./Public.css"
import { useDispatch } from 'react-redux'
import { logout } from '../../App/features/authSlice'
import Header from '../../UI/Header/Header'
import Hero from '../../UI/Hero/Hero'

function Public() {
  const dispatch = useDispatch()

  return (
    <>
      <Header />
      <main className="main">
        <Hero />
        <section className="public">
          <div className="container">
            <h2>PUBLIC AH</h2>
            <button onClick={() => dispatch(logout())}>Logout</button>
          </div>
        </section>
      </main>
    </>
  )
}

export default Public