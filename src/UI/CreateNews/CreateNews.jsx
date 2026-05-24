import React, { useEffect, useState } from 'react'
import "./CreateNews.css"
import { useGetUsersQuery } from '../../App/services/authApi'
import { useSelector } from 'react-redux'
import { useCreateNewsMutation } from '../../App/services/publicApi'
import { useNavigate } from 'react-router-dom'

function CreateNews() {
    
    const userId = useSelector(state => state.auth.userId)
    const {data:users,isLoading} = useGetUsersQuery()
    console.log(users);
  const [publis,{isLoad}] = useCreateNewsMutation()
      const mee = users?.find((el) => el.id == userId)
    console.log(mee);
const navigate = useNavigate()

    const [step, setStep] = useState(1)
    const [newsData, setNewsData] = useState({
      title: "",
      text: "",
      img: "",
      imgFile: null,
      author:  "",
      categories: [],
      is_published: true,
      views: 0
    })
  useEffect(() => {
    if (mee) {
      setNewsData(state => ({ ...state, author: mee.full_name || "" }))
    }
  }, [mee])


   async function hundleSubmit(e) {
    e.preventDefault()
    try{
      const res = await publis({
      title: newsData.title,
      text: newsData.text,
      img: newsData.img,
      author: newsData.author,  
      categories: newsData.categories,
      is_published: newsData.is_published,
      views: newsData.views
    }).unwrap()
      console.log(res);
    
      
    }catch(err){
      console.log(err); 
      
    }
   }
  

  function hundleChange(e) {
    const { name, value } = e.target
    setNewsData((state) => ({
      ...state,
      [name]: value,
    }))
  }

  const steps = [
    { number: 1, label: "Image" },
    { number: 2, label: "Content" },
    { number: 3, label: "Category" },
    { number: 4, label: "Confirm" },
  ]

  return (
    <div className="createNews">
      <div className="container">
        <h2 className="createNews__title">Publish the news</h2>

        <div className="steps">
          {steps.map((s) => (
            <div key={s.number} className={`step ${step === s.number ? 'active' : ''} ${step > s.number ? 'done' : ''}`}>
              <div className="step__circle">{step > s.number ? '✓' : s.number}</div>
              <p className="step__label">{s.label}</p>
            </div>
          ))}
          <div className="steps__line"></div>
        </div>

        <div className="create__box">
          <form action="" onSubmit={(e)=> hundleSubmit(e)}>
          <div className="box__wrapper">

            {/* LEFT - Preview */}
            <div className="box__left">
              <p className="preview__label">Preview</p>
              <div className="preview__card">
                {newsData.img
                  ? <img src={newsData.img} alt="" className="box__img" />
                  : <div className="box__img__placeholder"></div>
                }
                <div className="preview__info">
                  <h2 className="box__title">{newsData.title || "Title will appear here"}</h2>
                  <p className="box__text">{newsData.text || "Text will appear here..."}</p>
                  <div className="box__small__wrapp">
                    <p className="box__author"> {newsData.author || "Author"}</p>
                    <div className="box__categories">
                      {newsData.categories.length > 0
                        ? newsData.categories.map((c, i) => <span key={i} className="box__category">{c}</span>)
                        : <span className="box__category empty">No category</span>
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT - Form */}
            <div className="box__right">
            {step === 1 && (
  <div className="step__content">
    <h3 className="step__title">Add image</h3>
    <input
      type="text"
      name="img"
      placeholder="https://example.com/image.jpg"
      className="create__input"
      value={newsData.img}
      onChange={hundleChange}
    />
  </div>
)}

              {step === 2 && (
                <div className="step__content">
                  <h3 className="step__title">Add title & text</h3>
                  <input
                    type="text"
                    name="title"
                    placeholder="News title"
                    className="create__input"
                    value={newsData.title}
                    onChange={hundleChange}
                  />
                  <textarea
                    name="text"
                    placeholder="News text..."
                    className="create__textarea"
                    value={newsData.text}
                    onChange={hundleChange}
                  />
                </div>
              )}

              {step === 3 && (
                <div className="step__content">
                  <h3 className="step__title">Select categories</h3>
                  <div className="categories__grid">
                    {["sports", "events", "academic", "achievements", "general", "announcements"].map((cat) => (
                      <div
                        key={cat}
                        className={`category__chip ${newsData.categories.includes(cat) ? 'selected' : ''}`}
                        onClick={() => {
                          setNewsData(state => ({
                            ...state,
                            categories: state.categories.includes(cat)
                              ? state.categories.filter(c => c !== cat)
                              : [...state.categories, cat]
                          }))
                        }}
                      >
                        {cat}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="step__content">
                  <h3 className="step__title">Confirm & Publish</h3>
                  <div className="confirm__list">
                    <div className="confirm__row">
                      <span className="confirm__label">Title</span>
                      <span className="confirm__value">{newsData.title || "—"}</span>
                    </div>
                    <div className="confirm__row">
                      <span className="confirm__label">Author</span>
                      <span className="confirm__value">{newsData.author || "—"}</span>
                    </div>
                    <div className="confirm__row">
                      <span className="confirm__label">Categories</span>
                      <span className="confirm__value">{newsData.categories.join(", ") || "—"}</span>
                    </div>
                    <div className="confirm__row">
                      <span className="confirm__label">Image</span>
                      <span className="confirm__value">{newsData.img ? "✓ Added" : "—"}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="box__nav">
            {step > 1 && (
              <button className="box__back" onClick={() => setStep(s => s - 1)} type='button'>Back</button>
            )}
            {step < 4
              ? <button className="box__next" onClick={() => setStep(s => s + 1)} type='button'>Next</button>
              : <button className="box__publish" type='submit'>Publish</button>
            }
          </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateNews