import Image from "next/image"

export default function HeroSplitBackground() {
  return (
    <section
      className="relative w-full min-h-screen flex flex-col md:flex-row overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url('/wiw/wiwbgg.jpg')`,
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/30 md:bg-transparent"></div>

      {/* Left: Diamond Image layout */}
      <div className="relative w-full md:w-1/2 h-[400px] md:h-auto flex items-center justify-center z-10">
        <div className="relative w-full h-full">
          {/* Diamond 1 (Top) */}
          <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] lg:w-[200px] lg:h-[200px] bg-white border-4 border-white shadow-lg overflow-hidden rotate-45 md:left-[70%] group">
            <div className="w-full h-full flex items-center justify-center rotate-[-45deg] scale-[1.4] group-hover:scale-[1.55] transition-transform duration-500 ease-out will-change-transform">
              <div
                className="w-full h-full animate-zoom-in-out"
                style={{ animationDelay: "0.2s", animationDuration: "1.6s" }}
              >
                <Image
                  src="/wiw/wiww.jpg"
                  alt="community image"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover rounded-none"
                />
              </div>
            </div>
          </div>

          {/* Diamond 2 (Middle) */}
          <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] lg:w-[200px] lg:h-[200px] bg-white border-4 border-white shadow-lg overflow-hidden rotate-45 md:left-[70%] group">
            <div className="w-full h-full flex items-center justify-center rotate-[-45deg] scale-[1.4] group-hover:scale-[1.55] transition-transform duration-500 ease-out will-change-transform">
              <div
                className="w-full h-full animate-zoom-in-out"
                style={{ animationDelay: "0.6s", animationDuration: "1.8s" }}
              >
                <Image
                  src="/wiw/wiww1.jpg"
                  alt="community image"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover rounded-none"
                />
              </div>
            </div>
          </div>

          {/* Diamond 3 (Bottom) */}
          <div className="absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] lg:w-[200px] lg:h-[200px] bg-white border-4 border-white shadow-lg overflow-hidden rotate-45 md:left-[70%] group">
            <div className="w-full h-full flex items-center justify-center rotate-[-45deg] scale-[1.4] group-hover:scale-[1.55] transition-transform duration-500 ease-out will-change-transform">
              <div
                className="w-full h-full animate-zoom-in-out"
                style={{ animationDelay: "1s", animationDuration: "2s" }}
              >
                <Image
                  src="/wiw/wiw7.jpg"
                  alt="community image"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover rounded-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right half: Content */}
      <div className="relative z-10 w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 text-center md:text-left">
        <div className="max-w-md">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5F5F0] mb-4">Why It Works</h1>
          <div className="space-y-4 text-lg md:text-xl text-[#E6D8C3] mb-6">
            <div>
              <h2 className="font-semibold text-[#F5F5F0]">For Customers:</h2>
              <p>Book events easily, find trusted vendors, and enjoy hassle-free experiences.</p>
            </div>
            <div>
              <h2 className="font-semibold text-[#F5F5F0]">For Managers:</h2>
              <p>Organize and track events efficiently with real-time updates and tools.</p>
            </div>
            <div>
              <h2 className="font-semibold text-[#F5F5F0]">For Vendors:</h2>
              <p>Showcase your services, connect with clients, and grow your business.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
