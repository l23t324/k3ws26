import { FaYoutube } from 'react-icons/fa';
import logo from '/logo.svg';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    /* h-dvh (Dynamic Viewport Height) fixed the rotation cut-off */
    /* overflow-y-auto allows scrolling if landscape mode is too short */
    <div className="h-dvh w-screen flex flex-col font-sans overflow-x-hidden overflow-y-auto bg-[#221F1C]">
      
      {/* Upper Content Section */}
      <main className="flex-1 w-full flex flex-col items-center justify-center text-white px-6 md:px-10">
        
        <div className="w-full max-w-5xl py-8">
          
          {/* Logo Section */}
          <div className="text-left animate-fade-in [animation-delay:200ms] opacity-0">
            <img 
              src={logo} 
              alt="Knee Wall Studios®" 
              className="h-auto w-[250px] md:w-[550px]" 
            />
            
            <div className="w-full h-[1px] bg-gray-500 my-4"></div>
            
            {/* Responsive Offset: pr-4 on mobile, pr-12 on larger screens */}
            <div className="w-full text-right pr-4 md:pr-12 animate-fade-in [animation-delay:600ms] opacity-0">
              <p className="text-lg md:text-4xl font-light tracking-[0.2em] text-gray-300 uppercase">
                Animated Entertainment
              </p>
            </div>
          </div>

          {/* YouTube Button - Smaller on mobile to prevent overflow */}
          <div className="flex justify-center mt-10 md:mt-20 animate-fade-in [animation-delay:1000ms] opacity-0">
            <a 
              href="https://www.youtube.com/@KneeWallStudios" 
              target="_blank" 
              rel="noopener noreferrer"
              /* The ® symbol can be pasted directly into the string or use \u00AE */
              aria-label="Visit Knee Wall Studios® on YouTube" 
              className="transition-transform hover:scale-105 active:scale-95 group"
            >
              <div className="bg-[#FF0000] p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl flex items-center justify-center group-hover:shadow-[0_0_40px_rgba(255,0,0,0.4)] transition-shadow">
                <FaYoutube className="text-white text-5xl md:text-9xl" />
              </div>
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#0052CC] py-6 md:py-12 text-center text-white shrink-0">
        <p className="text-xs md:text-lg tracking-[0.2em] md:tracking-[0.3em] uppercase px-4">
          © {currentYear} KNEE WALL STUDIOS®. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;