import React from 'react'
import "./Profile.css"
import { useGetUsersQuery } from '../../App/services/authApi'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTheme } from '../../App/features/authSlice'
import night from "../../assets/night.png"
import day from "../../assets/day.png"
import { useNavigate } from 'react-router-dom'

function Profile() {
  const {data:users, isLoading} = useGetUsersQuery()
  const userId = useSelector(state => state.auth.userId)
  const isDark = useSelector(state => state.auth.isDark)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = users?.find((el) => el.id == userId)

  return (
    <div className={`profile ${isDark ? 'dark' : ''}`}>
      <div className="profile__leave" onClick={()=> navigate("/public")}>X</div>
      <div className="profile__switch" onClick={() => dispatch(toggleTheme())}>
        <div className={`switch__track ${isDark ? 'dark' : ''}`}>
          <div className={`switch__thumb ${isDark ? 'dark' : ''}`}>
            <img src={isDark ? night : day} alt="" className="switch__icon" />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="profile__wrapper">

          {/* LEFT - профиль */}
          <div className="profile__left">
            <div className="profile__card">
              <div className="profile__avatar">
                {user?.full_name?.charAt(0).toUpperCase() || "?"}
              </div>
              <h2 className="profile__name">{user?.full_name || "—"}</h2>
              <span className={`profile__role__badge ${user?.role}`}>{user?.role}</span>
              <div className="profile__info">
                <div className="profile__row">
                  <span className="profile__label">Email</span>
                  <span className="profile__value">{user?.email || "—"}</span>
                </div>
                <div className="profile__row">
                  <span className="profile__label">Phone</span>
                  <span className="profile__value">{user?.phone || "—"}</span>
                </div>
                <div className="profile__row">
                  <span className="profile__label">Class</span>
                  <span className="profile__value">{user?.class_name || "—"}</span>
                </div>
                <div className="profile__row">
                  <span className="profile__label">Since</span>
                  <span className="profile__value">{user && new Date(user.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - статистика */}
          <div className="profile__right">
            <div className="profile__stat__card">
              <span className="stat__icon">🏆</span>
              <h3 className="stat__value">0</h3>
              <p className="stat__label">Achievements</p>
            </div>
            <div className="profile__stat__card">
              <span className="stat__icon">⭐</span>
              <h3 className="stat__value">0</h3>
              <p className="stat__label">Points</p>
            </div>
            <div className="profile__stat__card">
              <span className="stat__icon">⚠️</span>
              <h3 className="stat__value">0</h3>
              <p className="stat__label">Penalties</p>
            </div>
            <div className="profile__stat__card">
              <span className="stat__icon">📚</span>
              <h3 className="stat__value">0</h3>
              <p className="stat__label">Courses</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Profile