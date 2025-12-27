import React, { memo } from 'react'
import style from './feature.module.css'

const Feature = memo(({ heading, para, layout }) => {
  return (
    <div
      className={
       `${
         layout
          ? style.gpt3_feature_container_column
          : style.gpt3_feature_container_row
       } `
      }
    >
      <div className={style.gpt3_feature_line_contaienr}>
        <span className={style.gpt3_feature_line}></span>
        <h3>{heading}</h3>
      </div>

      <p>{para}</p>
    </div>
  )
})

export default Feature
