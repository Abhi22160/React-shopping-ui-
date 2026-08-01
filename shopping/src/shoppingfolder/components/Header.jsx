import React from 'react'

const Header = () => {
  return (
    <div className='headersection'>

      <div className="left">
        <div className="title">
          <h2>Shopping Mall</h2>
        </div>
      </div>

      <div className="center">
        <ul>
          <li><button>Women</button></li>
          <li><button>Men</button></li>
          <li><button>Child</button></li>
          <li><button>Beauty</button></li>
        </ul>
      </div>

      <div className="search">
        <input type="text" placeholder="Search..." />
        <button>Search</button>
      </div>

      <div className="right">
        <div className="signin">
          <button>Sign In / Sign Up</button>
        </div>

        <div className="cart">
          <button>🛒 Cart</button>
        </div>
      </div>

    </div>
  )
}

export default Header