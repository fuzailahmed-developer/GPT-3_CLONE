import React from 'react'
import style from './blog.module.css'
import blog1 from '../../assets/blog01.png'
import blog2 from '../../assets/blog02.png'
import blog3 from '../../assets/blog03.png'
import blog4 from '../../assets/blog04.png'
import blog5 from '../../assets/blog05.png'

const Blog = () => {

  const data = [
    {
      id : 1,
      image : blog1,
      date : 'Sep 26, 2021',
      para : 'GPT-3 and Open  AI is the future. Let us exlore how it is?',
      btn : 'Read Full Article'
    },
    {
      id : 2,
      image : blog2,
      date : 'Sep 26, 2021',
      para : 'GPT-3 and Open  AI is the future. Let us exlore how it is?',
      btn : 'Read Full Article'
    },
    {
      id : 3,
      image : blog3,
      date : 'Sep 26, 2021',
      para : 'GPT-3 and Open  AI is the future. Let us exlore how it is?',
      btn : 'Read Full Article'
    },
    {
      id : 4,
      image : blog4,
      date : 'Sep 26, 2021',
      para : 'GPT-3 and Open  AI is the future. Let us exlore how it is?',
      btn : 'Read Full Article'
    },
    {
      id : 5,
      image : blog5,
      date : 'Sep 26, 2021',
      para : 'GPT-3 and Open  AI is the future. Let us exlore how it is?',
      btn : 'Read Full Article'
    },
  ]

  return (
    <div className={`${style.gpt3_blog_container} section__padding`} data-aos="fade-up">
      <div className={`${style.gpt3_blog}`}>
        <div className={`${style.gpt3_blog_top}`}>
          <h2 className='gradient__text'>
            A lot is happening, <br />
            We are blogging about it.
          </h2>
        </div>
        <div className={`${style.gpt3_blog_bottom}`}>
            {
              data.map((card) => (
                <div key={card.id} className={style.blog_card_wrapper}>
                  <div>
                    <img src={card.image} alt="" />
                  </div>
                  <div>
                    <span>{card.date}</span>
                    <h3>{card.para}</h3>
                    <span>{card.btn}</span>
                  </div>
                </div>
              ))
            }
        </div>
      </div>
    </div>
  )
}

export default Blog