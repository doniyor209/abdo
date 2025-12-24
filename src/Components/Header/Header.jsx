import  './Header.css'

function Header() {
  return (
    <div>
      <header>
        <div className="container">
            <img src="./a.png" alt="Header Photo" />
            <nav>
                <ul>
                    <li>
                        <a href="#">Home</a>
                        <a href="#">About us</a>
                        <a href="#">Other centers</a>
                        <a href="#">Contact us</a>
                    </li>
                </ul>
            </nav>
            <div className='HeaderButtons'>
                <button>Login</button>
                <button>Register</button>
            </div>
        </div>
      </header>
    </div>
  )
}

export default Header
