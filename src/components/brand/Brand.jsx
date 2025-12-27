import React from 'react'
import style from './brand.module.css'
import {atlassian,google,shopify,dropbox,slack} from './import'
const Brand = () => {
  return (
    <div className={`${style.gpt3_brand} section__padding`} data-aos="fade-up">
        <img src={google} alt="img" />
        <img src={slack} alt="img" />
        <img src={atlassian} alt="img" />
        <img src={dropbox} alt="img" />
        <img src={shopify} alt="img" />
    </div>
  )
}

export default Brand