
function Navbar() {
  const links = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'education' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Abhishek<span>.</span>
      </a>

      <div className="nav-links">
        {links.map((link) => (
          <a key={link.id} href={`#${link.id}`}>
            {link.name}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-button">
        Hire Me
      </a>
    </nav>
  );
}

export default Navbar;
