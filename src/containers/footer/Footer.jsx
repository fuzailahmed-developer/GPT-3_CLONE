import React from 'react'
import style from './footer.module.css'
import logo from '../../assets/logo.svg'

const Footer = () => {

  const link = [
    {
      id : 1,
      heading : 'Links',
      links : [
        'Overons',
        'Social Media',
        'Counters',
        'Contact'
      ]
    },
    {
      id : 2,
      heading : 'Company',
      links : [
        'Terms & Conditions',
        'Privacy Policy',
        'Contact'
      ]
    },
    {
      id : 3,
      heading : 'Get in touch',
      links : [
        'Crechterwoord K12 182 DK Alknjkcb',
        '085-132567',
        'info@payme.net'
      ]
    },
  ]

  return (
    <div className={`${style.gpt3_footer_container} section__padding`}>
        <div className={style.gpt3_footer}>
          <div className={`${style.gpt3_footer_top}`} data-aos="fade-up">
                <h3 className='gradient__text'>
                  Do you want to step in to the future before others
                </h3>
                <button>
                  Request Early Access
                </button>
          </div>
          <div className={style.gpt3_footer_bottom} >
            <div className={style.gpt3_footer_bottom_top}>
              <div>
                <img src={logo} alt="logo" height={30}/>
                <p>
                  Crechterwoord K12 182 DK <br /> Alknjkcb, All Rights Reserved
                </p>
              </div>
                {
                  link.map((item) => (
                    <ul key={item.id}>
                      <h4>{item.heading}</h4>
                      {
                        item.links.map((item_link,idx) => (
                          <li key={idx}>{item_link}</li>
                        ))
                      }
                    </ul>
                  ))
                }  
            </div>
            <div className={style.gpt3_footer_bottom_bottom}>
                <p>© 2021 GPT-3. All rights reserved.</p>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Footer