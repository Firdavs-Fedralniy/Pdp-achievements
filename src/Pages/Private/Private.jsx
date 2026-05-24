import React from 'react'
import "./Private.css"
import { useDeleteUserMutation, useGetUsersQuery } from '../../App/services/authApi'
import { useDispatch, useSelector } from 'react-redux'
import { logout, toggleTheme } from '../../App/features/authSlice'
import { useNavigate } from 'react-router-dom'
import night from "../../assets/night.png"
import day from "../../assets/day.png"
import { useDeleteNewsMutation, useGetNewsQuery } from '../../App/services/publicApi'

function Private() {
  const {data:users, isLoading:isLoad} = useGetUsersQuery()
  const [deleteUser, {isLoading}] = useDeleteUserMutation()
  console.log(users);
  const {data:news, isLOading:isReseting} = useGetNewsQuery()
  console.log(news);
   
  
  const userId = useSelector(state => state.auth.userId)
  const isDark = useSelector(state => state.auth.isDark)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [deleteNews,{isLoading:isDeleting}] = useDeleteNewsMutation()
  const formatDate = (date) => {
    const d = new Date(date)
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    return `${day}.${month}.${year} ${Number(hours) + 5}:${minutes}`
  }

 async function hundleDelete(id){
    try{
      const res = await deleteNews(id).unwrap()
      console.log(res);
      
    }catch(err){
      console.log(err);
      
    }
  }



  return (
    <div className={`private ${isDark ? 'dark' : ''}`}>
      <div className="container">
        <div className="private___title__info">
          <img src="" alt="" className="private__img" />
          <h2 className="private__title">PDP Admin Panel</h2>
          <div className="private__actions">
            <div className="private__switch" onClick={() => dispatch(toggleTheme())}>
              <div className={`switch__track ${isDark ? 'dark' : ''}`}>
                <div className={`switch__thumb ${isDark ? 'dark' : ''}`}>
                  <img src={isDark ? night : day} alt="" className="switch__icon" />
                </div>
              </div>
            </div>
            <button className="private__logout" onClick={() => {
              dispatch(logout())
              navigate("/login")
            }}>Logout</button>
          </div>
        </div>
        <div className="private__infobox">
          <div className="private__table__header">
            <span>#</span>
            <span>Full Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Created At</span>
            <span>Phone</span>
            <span>User Class</span>
            <span>Delete</span>
          </div>
          {users && users.map((el, index) => (
            <div className="private__row" key={el.id}>
              <span>{index + 1}</span>
              <span className={userId == el.id ? "yes" : ""}>{el.full_name || "—"}</span>
              <span>{el.email || "—"}</span>
              <span className={`private__role__badge ${el.role}`}>{el.role || "—"}</span>
              <span className="private__date">{formatDate(el.created_at)}</span>
              <span className="private__phone">{el.phone || "-"}</span>
              <span className="private__class">{el.role == "admin" ? "User is Admin" : el.class_name || "--"}</span>
              <span className='private__delete'>
                <button className='private__delete__btn' disabled={isLoading} onClick={() => deleteUser(el.id)}>Delete</button>
              </span>
            </div>
          ))}
        </div>
        <div className="private__news">
          <h2 className="private__news__title">Publish news</h2>
          <div className="private__create">
            <h2 className="create__title">Let's publish the news</h2>
            <button className="create__button" onClick={()=> navigate("/createnews")}>Create</button>
          </div>
          <div className="private__news__table">
  <div className="private__news__header">
    <span>#</span>
    <span>Title</span>
    <span>Author</span>
    <span>Categories</span>
    <span>Views</span>
    <span>Published</span>
    <span>Created At</span>
    <span>Delete</span>
  </div>
  {news && news.map((el, index) => (
    <div className="private__news__row" key={el.id}>
      <span>{index + 1}</span>
      <span className="news__row__title">{el.title || "—"}</span>
      <span>{el.author || "—"}</span>
      <span className="news__row__cats">
        {el.categories?.map((cat, i) => (
          <span key={i} className="news__cat__badge">{cat}</span>
        ))}
      </span>
      <span>{el.views}</span>
      <span className={`news__published ${el.is_published ? 'yes' : 'no'}`}>
        {el.is_published ? "✓" : "✗"}
      </span>
      <span className="private__date">{formatDate(el.created_at)}</span>
      <span>
        <button className="private__delete__btn" onClick={()=> hundleDelete(el.id)}>Delete</button>
      </span>
    </div>
  ))}
</div>

        </div>
      </div>
    </div>
  )
}

export default Private