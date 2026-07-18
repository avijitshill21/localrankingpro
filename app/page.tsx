export default function Home() {

  return (

    <main>

      {/* Navbar */}
      <nav className="navbar">

        <h1>
          Local Ranking Pro
        </h1>

        <div>
          <a href="#">
            Home
          </a>

          <a href="#">
            Services
          </a>

          <a href="#">
            Contact
          </a>
        </div>

      </nav>


      {/* Hero Section */}
      <section className="hero">

        <h2>
          Grow Your Business Online
        </h2>

        <p>
          We help businesses improve their online presence
          with professional digital solutions.
        </p>

        <button>
          Get Started
        </button>

      </section>


      {/* Services */}
      <section className="services">

        <h2>
          Our Services
        </h2>


        <div className="cards">

          <div className="card">
            <h3>
              SEO
            </h3>

            <p>
              Improve your Google ranking.
            </p>
          </div>


          <div className="card">

            <h3>
              Web Design
            </h3>

            <p>
              Modern responsive websites.
            </p>

          </div>


          <div className="card">

            <h3>
              Marketing
            </h3>

            <p>
              Grow your online audience.
            </p>

          </div>

        </div>

      </section>


      {/* Footer */}
      <footer>

        <p>
          © 2026 Local Ranking Pro
        </p>

      </footer>


    </main>

  );

}