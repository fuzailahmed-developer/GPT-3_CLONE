import React from 'react'
import style from './possibility.module.css'
import PossibilityImg  from '../../assets/possibility.png'
const Possibility = () => {
  return (
    <div className={`${style.what_gpt3_possibility_container} section__padding`} data-aos="fade-up">
      <div className={`${style.what_gpt3_possibility}`}>
        <div className={`${style.what_gpt3_possibility_left}`}>
          <img src={PossibilityImg} alt="" />
        </div>
        <div className={`${style.what_gpt3_possibility_right}`}>
          <span>
            Request Early Access to Get Started
          </span>
          <h2 className='gradient__text'>
            The possibilities are beyond your imagination
          </h2>
          <p>
            Yet bed any for travelling assistance indulgence unpleasing. Not thoughts all exercise blessing. Indulgence way everything joy alteration boisterous the attachment. Party we years to order allow asked of.
          </p>
          <span>
            Request Early Access to Get Started
          </span>
        </div>
      </div>
    </div>
  )
}

export default Possibility