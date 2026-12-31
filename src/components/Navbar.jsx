import { DarkModeSwitch } from 'react-toggle-dark-mode'
import { useTheme } from '../context/themeContext.jsx'

const Navbar = () => {
    const { isDarkMode, toggleDarkMode } = useTheme();
    return (
        <>
            <nav className='portfolio-navbar flex justify-between py-5 px-7 items-center sticky z-20 top-0 md:text-md text-sm' data-theme={isDarkMode ? 'dark' : 'light'}>
                <ul className="nav-enter nav-home">
                    <li className={!isDarkMode?'text-black':'text-white'}>/Home</li>
                </ul>

                <ul className='nav-enter nav-links flex md:gap-9 gap-4 shadow-sm bg-amber-300 p-0 md:py-2 rounded-full px-3 py-0.5 md:px-7 uppercase'>
                    <li><a className={isDarkMode?'text-black':''} href="#About">About</a></li>
                    <li><a className={isDarkMode?'text-black':''} href="#Projects">Projects</a></li>
                    {/* <li><a className={isDarkMode?'text-black':''} href="#Contact">Contact</a></li> */}
                </ul>

                <ul className='nav-enter nav-toggle flex gap-4 text-2xl items-center'>
                    <DarkModeSwitch
                        checked={isDarkMode}
                        onChange={toggleDarkMode}
                        size={27}

                    />
                    {/* <li><a href="https:github.com/vaagishwar" target="_blank" ><img src={github} alt="github" className='size-8 object-contain' /></a></li> */}
                </ul>
            </nav>
        </>
    )
}

export default Navbar
