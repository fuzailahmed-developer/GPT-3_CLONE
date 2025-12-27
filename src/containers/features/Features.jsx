import React from 'react'
import style from './features.module.css'
import { Feature } from '../../components'

const data = [
  {
    id: 1,
    heading: 'Improving end distrusts instantly',
    para: 'From they fine john he give of rich he. They age and draw mrs like. Improving end distrusts may instantly was household applauded.'
  },
  {
    id: 2,
    heading: 'Become the tended active',
    para: 'Considered sympathize ten uncommonly occasional assistance sufficient not. Letter of on become he tended active enable to.'
  },
  {
    id: 3,
    heading: 'Message or am nothing',
    para: 'Led ask possible mistress relation elegance eat likewise debating. By message or am nothing amongst chiefly address.'
  },
  {
    id: 4,
    heading: 'Really boy law county',
    para: 'Really boy law county she unable her sister. Feet you off its like like six. Among sex are leave law built now. In built table in an rapid blush.'
  }
]

const Features = () => {
  return (
    <div className={`section__padding ${style.what_gpt3_features_container}`} data-aos="fade-up">
      <div className={`${style.what_gpt3_features}`}>
        <div className={`${style.what_gpt3_features_left}`}>
          <h1 className='gradient__text'>
            The Future is Now and You Just Need To Realize It. Step into Future Today & Make it Happen.
          </h1>
          <p >
            Request Early Access to Get Started
          </p>
        </div>
        <div className={style.what_gpt3_features_right}>
          {data.map(item => (
            <div key={item.id} className={style.feature_wrapper}>
              <Feature
                heading={item.heading}
                para={item.para}
                layout={true}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features