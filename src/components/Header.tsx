const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-sm">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-bold bg-gradient-to-r from-accent to-pink-500 bg-clip-text text-transparent">
          Portfolio
        </a>
        <ul className="flex gap-6 text-sm text-gray-300">
          {['关于', '项目', '联系'].map((item) => (
            <li key={item}>
              <a href={`#${item}`} className="hover:text-accent-light transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
