export default function AboutUsSection() {
  return (
    <section
      id="about"
      className="w-full py-12 md:py-16 lg:py-20 relative overflow-hidden"
      style={{
        backgroundImage: 'url("/about/aboutbg.jpg?height=1080&width=1920")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Content shifted to the right */}
      <div className="container px-6 md:px-12 lg:px-20 relative z-10 flex justify-center md:justify-end bg-black/50 rounded-2xl py-10">
        <div className="max-w-3xl text-center md:text-left md:mr-16">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4 text-[#F5F5F0] tracking-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            ABOUT US
          </h2>

          <p className="text-lg mb-6 text-[#E6D8C3] leading-relaxed">
            We help you to never feel limited to pursue your dreams or ambition. Your dreams deserve more than likes &
            followers. They deserve momentum. No more waiting for the right network, stage, or tools.
          </p>

          <hr className="border-t border-gray-300 my-6 w-3/4 md:ml-0 md:mr-auto mx-auto" />

          <p className="text-base text-[#E6D8C3] leading-relaxed">
            FT connects you with trustworthy helpful people, the right tools, and a stage to make things happen. Share
            your Ideas. Build your brand. Grow your journey. Ignite that Trendsetter inside of you.
          </p>
        </div>
      </div>
    </section>
  );
}
