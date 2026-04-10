export default function Contact() {
  return (
    <section className="bg-black text-white py-16 text-center">
      <h2 className="text-3xl font-semibold mb-4">Get In Touch</h2>

      <p className="text-gray-400 mb-8">
        I'm open to learning and feedback. Feel free to reach out!
      </p>

      <div className="flex justify-center gap-4">
        <a href="mailto:bhadrapriya2006@gmail.com" className="bg-white text-black px-6 py-2 rounded-lg">
          Email Me
        </a>

        <a href="https://github.com/bhadrapriya123" target="_blank" className="border border-gray-600 px-6 py-2 rounded-lg">
          GitHub
        </a>
      </div>

      <p className="text-gray-600 text-sm mt-10">
        Built by Bhadrapriya N
      </p>
    </section>
  );
}