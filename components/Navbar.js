export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black text-white flex justify-between items-center px-6 py-4 border-b border-gray-800 z-50">
      
      <h1 className="font-bold text-lg">
        Bhadrapriya
      </h1>
       
<ul className="hidden md:flex gap-6 text-sm">
  <li>
    <a href="#skills" className="hover:text-gray-400">Skills</a>
  </li>
  <li>
    <a href="#projects" className="hover:text-gray-400">Projects</a>
  </li>
  <li>
    <a href="#contact" className="hover:text-gray-400">Contact</a>
  </li>
</ul>
    </nav>
  );
}