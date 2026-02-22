export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFDFD] text-[#111111] font-sans pb-20 selection:bg-black selection:text-white">
      {/* Minimal Navbar */}
      <nav className="flex justify-between items-center py-6 px-6 lg:px-12 mb-12 lg:mb-24 max-w-[1600px] mx-auto w-full">
        <div className="font-semibold text-xl tracking-tight">Artemis.</div>
        <button className="px-5 py-2.5 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
          Let's talk
        </button>
      </nav>

      <section className="px-6 lg:px-12 max-w-[1600px] mx-auto">
        {/* Hero Typography */}
        <div className="flex flex-col items-center text-center w-full mb-16 lg:mb-24 mt-4 lg:mt-10">
          <h1 className="text-[12vw] leading-[0.9] font-medium tracking-[-0.04em] text-[#111111] mb-12">
            Product &<br />
            Visual Designer
          </h1>
          
          <div className="flex items-center w-full max-w-3xl justify-center gap-4 lg:gap-8 mb-16">
            <div className="h-[1px] flex-1 bg-gray-200"></div>
            <p className="text-xs md:text-sm tracking-[0.3em] lg:tracking-[0.5em] uppercase text-gray-500 font-medium whitespace-nowrap">
              s t a r t u p s &nbsp; c a n &nbsp; c o u n t &nbsp; o n !
            </p>
            <div className="h-[1px] flex-1 bg-gray-200"></div>
          </div>
        </div>

        {/* Hero Image Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-start">
          {/* Image 1 */}
          <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] overflow-hidden rounded-2xl group">
            <img 
              src="https://framerusercontent.com/images/NUTdkRLYEoKo3q0xaYuGtoBUg.jpg?width=1800&height=1423" 
              alt="Design Work 1"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          
          {/* Image 2 (Offset lower in desktop view) */}
          <div className="relative w-full aspect-square lg:aspect-[3/4] overflow-hidden rounded-2xl lg:mt-16 group">
            <img 
              src="https://framerusercontent.com/images/v9by2y3t7Fgrb9sTYB57w099Lk.jpg?width=1800&height=1675" 
              alt="Design Work 2"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          
          {/* Image 3 */}
          <div className="relative w-full aspect-square lg:aspect-[3/4] overflow-hidden rounded-2xl group">
            <img 
              src="https://framerusercontent.com/images/GfQF9MJTOQgip3GZt7WYQlFA.png?width=1440&height=1440" 
              alt="Design Work 3"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          
          {/* Image 4 (Offset lower in desktop view) */}
          <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl lg:mt-16 group">
            <img 
              src="https://framerusercontent.com/images/sOV9oVng8G6eTcJz9mcCnJarYGE.jpg?width=1500&height=2100" 
              alt="Design Work 4"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
