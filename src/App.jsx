import './App.css'

const CATEGORY_CARDS = [
  {
    id: 1,
    title: "Appliances for your home | Up to 55% off",
    type: "multi",
    items: [
      { name: "Air conditioners", image: "https://m.media-amazon.com/images/I/71iYIUxkyhL._AC_UY327_FMwebp_QL65_.jpg" },
      { name: "Refrigerators", image: "https://m.media-amazon.com/images/I/71k2ft15Y+L._AC_SY145_.jpg" },
      { name: "Microwaves", image: "https://m.media-amazon.com/images/I/71Xzo-0aKYL._AC_UY327_FMwebp_QL65_.jpg" },
      { name: "Washing machines", image: "https://m.media-amazon.com/images/I/41hTvtwrraL._MCnd_AC_.jpg" }
    ],
    linkText: "See more"
  },
  {
    id: 2,
    title: "Revamp your home in style",
    type: "multi",
    items: [
      { name: "Bedsheets", image: "https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Furniture/2023/PCQC_new/Mattresses._SY116_CB573440912_.jpg" },
      { name: "Home decoration", image: "https://m.media-amazon.com/images/I/81GBoZTQ9dL._AC_SY110_.jpg" },
      { name: "Storage", image: "https://m.media-amazon.com/images/I/71t7AFgUtzL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Lighting", image: "https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_lighting_2._SY116_CB555624324_.jpg" }
    ],
    linkText: "Explore all"
  },
  {
    id: 3,
    title: "Starting ₹149 | Headphones",
    type: "single",
    image: "https://m.media-amazon.com/images/I/71ndbdVgC7L._AC_SY170_.jpg",
    linkText: "See all offers"
  },
  {
    id: 4,
    title: "Automotive essentials | Up to 60% off",
    type: "multi",
    items: [
      { name: "Cleaning accessories", image: "https://m.media-amazon.com/images/I/81W51oHKKvL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Tyre & rim care", image: "https://m.media-amazon.com/images/I/61Kl8dfUjCL._AC_UY327_FMwebp_QL65_.jpg" },
      { name: "Helmets", image: "https://m.media-amazon.com/images/I/61+QpRYX1QL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Vacuum cleaner", image: "https://m.media-amazon.com/images/I/61IB82MtijL._AC_UL480_FMwebp_QL65_.jpg" }
    ],
    linkText: "See more"
  },
  {
    id: 5,
    title: "Up to 60% off | Styles for men",
    type: "multi",
    items: [
      { name: "Clothing", image: "https://m.media-amazon.com/images/I/810cKrYCwUL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Footwear", image: "https://m.media-amazon.com/images/I/61pnwjryPxL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Watches", image: "https://m.media-amazon.com/images/I/61KmkbB+MAL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Bags & luggage", image: "https://m.media-amazon.com/images/I/41uhq+RCm7L._AC_UL480_FMwebp_QL65_.jpg" }
    ],
    linkText: "See all offers"
  },
  {
    id: 6,
    title: "Starting ₹99 | All your home improvement needs",
    type: "multi",
    items: [
      { name: "Spin mops, wipes & more", image: "https://m.media-amazon.com/images/I/61ZGcu33mbL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Bathroom hardware & accessories", image: "https://m.media-amazon.com/images/I/71kNttWqeeL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Hammers, screwdrivers & more", image: "https://m.media-amazon.com/images/I/71vJMWTus6L._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Extension boards, plugs & more", image: "https://m.media-amazon.com/images/I/51PKMDPYDVL._AC_UY327_FMwebp_QL65_.jpg" }
    ],
    linkText: "Explore all"
  },
  {
    id: 7,
    title: "Starting ₹199 | Amazon Brands & more",
    type: "multi",
    items: [
      { name: "Bedsheets", image: "https://m.media-amazon.com/images/I/61RN1NX-16L._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Curtains", image: "https://m.media-amazon.com/images/I/61eaYiCw2+L._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Ironing board & more", image: "https://m.media-amazon.com/images/I/81wYzaoJUzL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Home decor", image: "https://m.media-amazon.com/images/I/71L7RjXhAgL._AC_UL480_FMwebp_QL65_.jpg" }
    ],
    linkText: "Shop now"
  },
  {
    id: 8,
    title: "Minimum 50% off | Home, kitchen & more",
    type: "multi",
    items: [
      { name: "Kitchen appliances", image: "https://m.media-amazon.com/images/I/61dF3wuVn+L._AC_UY327_FMwebp_QL65_.jpg" },
      { name: "Home appliances", image: "https://m.media-amazon.com/images/I/71rH4vEE4nL._AC_UY327_FMwebp_QL65_.jpg" },
      { name: "Furniture", image: "https://m.media-amazon.com/images/I/71aXrCoBJEL._AC_UL480_FMwebp_QL65_.jpg" },
      { name: "Home decor", image: "https://m.media-amazon.com/images/I/51+g3OitrLL._AC_UL480_FMwebp_QL65_.jpg" }
    ],
    linkText: "Shop now"
  }
];

function App() {
  return (
    <div className="app">
      <header>
        <div className="nav-belt">
          <div className="nav-left">
            <div className="nav-logo">
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon Logo" className="logo-img" />
              <span className="logo-in">.in</span>
            </div>
            <div className="nav-location">
              <span className="location-line-1">Delivering to Mumbai 400001</span>
              <span className="location-line-2">Update location</span>
            </div>
          </div>

          <div className="nav-fill">
            <div className="nav-search">
              <select className="search-select">
                <option>All</option>
              </select>
              <input type="text" className="search-input" placeholder="Search Amazon.in" />
              <button className="search-button">Q</button>
            </div>
          </div>

          <div className="nav-right">
            <div className="nav-item">
              <span className="line-1">Hello, sign in</span>
              <span className="line-2">Account & Lists</span>
            </div>
            <div className="nav-item">
              <span className="line-1">Returns</span>
              <span className="line-2">& Orders</span>
            </div>
            <div className="nav-cart">
              <div className="cart-icon-wrapper">
                <svg className="cart-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="white" />
                </svg>
              </div>
              <span className="cart-label">Cart</span>
            </div>
          </div>
        </div>

        <div className="nav-main">
          <div className="nav-all">
            <span>☰ All</span>
          </div>
          <div className="nav-links">
            <span>Fresh</span>
            <span>Amazon miniTV</span>
            <span>Sell</span>
            <span>Best Sellers</span>
            <span>Mobiles</span>
            <span>Today's Deals</span>
            <span>Prime</span>
            <span>Customer Service</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="hero-banner"></div>

        <div className="content-grid">
          {CATEGORY_CARDS.map((card) => (
            <div className="grid-card" key={card.id}>
              <h2>{card.title}</h2>

              {card.type === "multi" && (
                <div className="card-images-4">
                  {card.items.map((item, index) => (
                    <div className="mini-card" key={index}>
                      <img src={item.image} alt={item.name} className="img-placeholder" />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              )}

              {card.type === "single" && (
                <div className="card-images-1">
                  <img src={card.image} alt={card.title} className="large-img-placeholder" />
                </div>
              )}

              <a href="#">{card.linkText}</a>
            </div>
          ))}
        </div>
      </main>

      <footer>
        <div className="back-to-top" onClick={() => window.scrollTo(0, 0)}>
          Back to top
        </div>

        <div className="footer-links-container">
          <div className="footer-col">
            <h3>Get to Know Us</h3>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Press Releases</a>
            <a href="#">Amazon Science</a>
          </div>
          <div className="footer-col">
            <h3>Connect with Us</h3>
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
          <div className="footer-col">
            <h3>Make Money with Us</h3>
            <a href="#">Sell on Amazon</a>
            <a href="#">Sell under Amazon Accelerator</a>
            <a href="#">Protect and Build Your Brand</a>
            <a href="#">Amazon Global Selling</a>
            <a href="#">Become an Affiliate</a>
            <a href="#">Fulfilment by Amazon</a>
            <a href="#">Advertise Your Products</a>
            <a href="#">Amazon Pay on Merchants</a>
          </div>
          <div className="footer-col">
            <h3>Let Us Help You</h3>
            <a href="#">COVID-19 and Amazon</a>
            <a href="#">Your Account</a>
            <a href="#">Returns Centre</a>
            <a href="#">100% Purchase Protection</a>
            <a href="#">Amazon App Download</a>
            <a href="#">Help</a>
          </div>
        </div>

        <div className="footer-line">
          <div className="footer-logo">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon Logo" className="logo-img" />
            <span className="logo-in">.in</span>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-links">
            <a href="#">Conditions of Use & Sale</a>
            <a href="#">Privacy Notice</a>
            <a href="#">Interest-Based Ads</a>
          </div>
          <span>© 1996-2026, Amazon.com, Inc. or its affiliates</span>
        </div>
      </footer>
    </div>
  )
}

export default App
