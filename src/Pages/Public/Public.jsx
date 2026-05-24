import React from 'react'
import "./Public.css"
import { useSelector } from 'react-redux'
import Header from '../../UI/Header/Header'
import Hero from '../../UI/Hero/Hero'
import { useGetNewsQuery } from '../../App/services/publicApi'
import img from "../../assets/shkyola.png"

function Public() {
  const isDark = useSelector(state => state.auth.isDark)
  const {data:news, isLOading} = useGetNewsQuery()
  console.log(news);
  

  return (
    <div className={isDark ? 'dark' : ''}>
      <Header />
      <main className="main">
        <Hero />
        <section className="last__news">
          <div className="container">
            <h2 className="news__title">Last News</h2>
            <div className="news__wrapper">
             {news?.map((el)=> (
              <>
               <div className="news__card">
                <img src={el.img} alt="" className="card__img" />
                <div className="card__info">
                  <h2 className="card__title">{el.title}</h2>
                  <p className="card__text">{el.text}</p>
                <div className="mini__wrapp">
  <p className="card__author">{el.author}</p>
       <div className="card__categories">
       {el.categories?.map((cat, i) => (
      <span key={i} className="card__category">{cat}</span>
    ))}
      </div>
        </div>
                </div>
                <button className="card__more">More Info</button>
              </div>
              </>
             ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Public