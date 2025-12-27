import React from 'react'
import style from './cta.module.css'

const CTA = () => {
  return (
    <div className={`${style.gpt3_cta_contaienr} section__padding`} data-aos="fade-up">
        <div className={style.gpt3_cta}>
          <div className={style.gpt3_cta_left}>
                <p>Request Early Access to Get Started</p>
                <h3>
                  Register today & start exploring the endless possiblities.
                </h3>
          </div>
          <div className={`${style.gpt3_cta_right}`}>
            <button>
              Get Started
            </button>
          </div>
        </div>
    </div>
  )
}

export default CTA