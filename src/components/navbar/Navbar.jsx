import React, { useState } from 'react'
import style from './navbar.module.css'
import { RiCloseLine, RiMenu3Line } from 'react-icons/ri'
import logo from '../../assets/logo.svg'


const Menu = () => (
  <>
    <p><a href="#home">Home</a></p>
    <p><a href="#wgpt3">What is GPT?</a></p>
    <p><a href="#possibility">Open AI</a></p>
    <p><a href="#features">Case Studies</a></p>
    <p><a href="#blog">Library</a></p>
  </>
)


const Navbar = () => {

  const [toggleMenu, setToggleMenu] = useState(false)

  return (
    <div className={style.gpt3__navbar}>
      <div className={style.gpt3__navbar_links}>
        <div className={style.gpt3_navbar_links_logo}>
          <img src={logo} alt="logo" />
        </div>
        <div className={style.gpt_navbar_links_container}>
          <Menu />
        </div>
      </div>
      <div className={style.gpt_navbar_sign}>
        <p>Sign in</p>
        <button>Sign up</button>
      </div>
      {/* mobile version */}
      <div className={style.gpt3_navbar_menu}>
        {
          toggleMenu ?
            <RiCloseLine color='#fff' size={27} onClick={() => setToggleMenu(!toggleMenu)} /> :
            <RiMenu3Line color='#fff' size={27} onClick={() => setToggleMenu(!toggleMenu)} />
        }
        {
          toggleMenu && (
            <div className={`${style.gpt3_navbar_menu_container} scale-up-center`}>
              <div className={style.gpt3_navbar_menu_container_links}>
                <Menu />
                <div className={`${style.gpt_navbar_menu_container_links_sign} ${style.gpt_navbar_sign}`}>
                  <p>Sign in</p>
                  <button>Sign up</button>
                </div>
              </div>
            </div>
          )
        }
      </div>
    </div>
  )
}

export default Navbar