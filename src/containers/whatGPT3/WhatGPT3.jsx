import React from 'react'
import style from './what-gpt3.module.css'
import Feature from '../../components/feature/Feature'

const data = [
  {
    id: 1,
    heading: 'Chatbots',
    para: 'We so opinion friends me message as delight. Whole front do of plate heard oh ought.'
  },
  {
    id: 2,
    heading: 'Knowledgebase',
    para: 'At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments.'
  },
  {
    id: 3,
    heading: 'Education',
    para: 'At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments b'
  }
]

const WhatGPT3 = () => {
  return (
    <div
      className={`${style.gpt3_what_gpt3} section__margin section__padding` }
      id="whgpt3"
      data-aos="fade-up"
    >
      <div className={style.gpt3_what_gpt3_feature}>
        
        <Feature
          heading="What is GPT-3"
          para="We so opinion friends me message as delight. Whole front do of plate heard oh ought. His defective nor convinced residence own. Connection has put impossible own apartments boisterous. At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by."
          layout={false}
        />

        <div className={style.gpt3_what_gpt3_heading}>
          <h1 className="gradient__text">
            The possibilities are beyond your imagination
          </h1>
          <p>Explore The Library</p>
        </div>

        <div className={style.gpt3_what_gpt3_feature_container}>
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

export default WhatGPT3
