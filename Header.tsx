export default function Header() {
  return (
    <header className="bg-[#1A1A1A] py-4 px-6 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Ghost Task Force</h1>
        <nav className="space-x-6">
          <a href="#about" className="text-white hover:text-gray-400">About</a>
          <a href="#operations" className="text-white hover:text-gray-400">Operations</a>
          <a href="#team" className="text-white hover:text-gray-400">Team</a>
          <a href="#intel" className="text-white hover:text-gray-400">Intel</a>
          <a href="#contact" className="text-white hover:text-gray-400">Contact</a>
        </nav>
      </div>
    </header>
  );
}