import me from '../assets/optimized/profile.webp'
import pdf from '../assets/Final_Resume.pdf'
import { useTheme } from '../context/themeContext.jsx'
import github from '../assets/github.png'


const Home = () => {


   const { isDarkMode } = useTheme()
  return (
    <>
  {/* <img src="https://cdn.builder.io/api/v1/image/assets%2FYJIGb4i01jvw0SRdL5Bt%2F266e05dba3864799b4715cf4bfd8aa2a" alt="" className='absolute -z-20 object-cover h-[785px] w-full bg-blend-darken' /> */}
      <div className={
    isDarkMode
      ? "absolute z-0 inset-0  w-full bg-[size:44px_44px] bg-[position:15px_43px] bg-[linear-gradient(to_right,#55555533_1px,transparent_1px),linear-gradient(to_bottom,#55555533_1px,transparent_1px)]"
      : "absolute z-0 inset-0  w-full bg-[size:44px_44px] bg-[position:15px_43px] bg-[linear-gradient(to_right,#55555511_1px,transparent_1px),linear-gradient(to_bottom,#55555511_1px,transparent_1px)]"
  } id='About' />
      {/* <div className=" select-text" className={isDarkMode? "absolute -z-10 inset-0 h-full w-full  bg-[size:40px_40px] bg-[linear-gradient(to_right,#55555533_1px,transparent_1px),linear-gradient(to_bottom,#55555533_1px,transparent_1px)]":"bg-[linear-gradient(to_right,#55555511_1px,transparent_1px),linear-gradient(to_bottom,#55555511_1px,transparent_1px)] absolute -z-10 inset-0 h-full w-full  bg-[size:40px_40px]"} id='About' /> */}
      <div className={isDarkMode?"relative z-10 min-h-[80vh] flex flex-col justify-center items-center gap-4 text-white":"relative z-10 min-h-[80vh] flex flex-col justify-center items-center gap-4 "}>


        <div className="hero-enter hero-profile profile-ring p-[4px] rounded-full bg-[conic-gradient(#db4437_0deg_70deg,#f4b400_70deg_140deg,#0f9d58_140deg_220deg,#4285f4_220deg_320deg,#db4437_320deg_360deg)]">

          <img src={me} alt="Vaagishwar M" width={480} height={480} fetchPriority="high" loading="eager" decoding="async" className={isDarkMode?"size-30 lg:size-40 rounded-full border-4 border-black":'size-30 lg:size-40 rounded-full border-4 border-white'} />
        </div>



        {/* <img src={me} alt="me.png" className='absolute bottom-0 -z-1 lg:size-[400px] object-cover w-[300px]' /> */}
        <h1 className='hero-enter hero-name name text-4xl lg:text-7xl'>Vaagishwar M</h1>
        <h1 className='hero-enter hero-subtitle max-w-[290px] sm:max-w-[300px] md:max-w-lg lg:text-2xl lg:max-w-3xl text-center pb-9' >Web Dev Intern | Zoho Cliqtrix Enthusiast | MERN-Stack Developer | IEEE Research Project & Open-Source Contribution</h1>

        <div className={isDarkMode?"absolute -top-19 h-40 w-full z-0 overlay bg-[linear-gradient(#030712ff,#03071200)]":"absolute -top-19 h-40 w-full z-0 overlay bg-[linear-gradient(#ffffffff,#ffffff00)] "} ></div>
        <div className="flex gap-4 items-center">
          <a className={isDarkMode?"resume-button hero-enter hero-resume text-sm md:text-lg bg-white rounded-full flex p-2 px-4 text-black font-medium shadow-xl m-1":"resume-button hero-enter hero-resume m-1 text-sm md:text-lg bg-black rounded-full flex p-2 px-4 text-white font-medium drop-shadow-2xl glossy-btn"} href={pdf} target='_blank' rel='noopener noreferrer' > Get Resume</a>
        <a className='hero-enter hero-github size-10' href='https://github.com/vaagishwar' target='_blank' rel='noopener noreferrer'><img src={github} alt="GitHub" width={96} height={96} className='' /></a>

        </div>
      <div className={isDarkMode?
        "absolute -bottom-34 h-70 w-full z-0 overlay bg-[linear-gradient(#03071200,#030712ff)]":
        "absolute -bottom-34 h-70 w-full z-0 overlay bg-[linear-gradient(#ffffff00,#ffffffff)]"}></div>
        </div>
    </>
  )
}

export default Home
