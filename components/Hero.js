export default function Hero() {
  return (
   <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-black text-white pt-20 fade-in">
      
      <p className="text-gray-400 mb-2">Hi, I'm</p>

      <h1 className="text-5xl font-bold mb-4">
        Bhadrapriya N
      </h1>

      <h2 className="text-lg text-gray-400 mb-6">
        Beginner Web Developer
      </h2>

      <p className="max-w-md text-gray-500 mb-8 leading-relaxed">
        I'm a beginner web developer who learns best by building, breaking, and fixing things.
      </p>

      <div className="flex gap-4">
        <a href="#projects" className="bg-white text-black px-6 py-2 rounded-lg">
          See My Work
        </a>

        <a href="https://github.com/bhadrapriya123" target="_blank" className="border border-gray-600 px-6 py-2 rounded-lg">
          GitHub
        </a>
      </div>

    </section>
  );
}