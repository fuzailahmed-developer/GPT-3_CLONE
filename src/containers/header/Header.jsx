import React from 'react'
import style from './header.module.css'
import people from '../../assets/people.png'
import ai from '../../assets/ai.png'

const Header = () => {
  return (
    <div className={`${style.gpt3_header} section__padding`} data-aos="fade-up">
      <div className={style.gpt3_header_content}>
        <h1 className='gradient__text'>
          Let’s Build Something amazing with GPT-3 OpenAI
        </h1>
        <p>Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment. Party we years to order allow asked of.</p>
        <div className={`${style.gpt3_header_content_input}`}>
          <input type="email" placeholder='Your Email Address' />
          <button>Get Started</button>
        </div>
        <div className={style.gpt3_header_content_people}>
          <img src={people} alt="people" />
          <p>1,600 people requested access a visit in last 24 hours</p>
        </div>
      </div>
      <div className={style.gpt3_header_image}>
        <img src={ai} alt="ai" />
      </div>
    </div>
  )
}

export default Header