function Navbar()
{
  return(
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
    <div className="container">
      <a className="navbar-brand" href="/">MyWebsite</a>

      <div className="navbar-nav">
        <a className="nav-link" href="/">Home</a>
        <a className="nav-link" href="/">About</a>
        <a className="nav-link" href="/">Services</a>
        <a className="nav-link" href="/">Contact</a>
      </div>
    </div>
  </nav>
  ); 
}
export default Navbar;