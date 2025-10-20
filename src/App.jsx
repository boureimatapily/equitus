import logo from "./assets/e.png";

function App() {
  return (
    <>
      <div className="container">
        <nav className="navbar  navbar-expand-lg navbg">
          <div className="container-fluid">
            <span className="navbar-brand">
              <img src={logo} alt="logo" style={{ with: 50, height: 50 }} />
            </span>

            <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0"></ul>
            </div>
            <div>
              <a
                className=" btn btn-light pb-1 mx-3"
                role="button"
                href="https://equitus.finances.ml/#quitus"
                style={{ color: "green", fontWeight: "bolder" }}
              >
                Retour <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </nav>

        <div className="container d-grid gap-2 d-sm-flex justify-content-sm-center">
          <form className="row g-3">
            <div className="col-auto">
              <label for="staticEmail2" class="visually-hidden">
                num
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Entrez un numero quitus"
                aria-label="Entrez un numero quitus"
                defaultValue="20250726KO-108982"
                alt="col1"
                style={{ borderRadius: 100}}
              />
            </div>
            <div className="col-auto">
              <label for="inputPassword2" class="visually-hidden">
                nif
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Entrez le NIF"
                defaultValue="085137475A"
                aria-label="Entrez le NIF"
                alt="col1"
                style={{ borderRadius: 100}}
              />
            </div>
           
          </form>
           <div className="col-auto">
              <button type="submit" class="btn btn-success mb-3">
                <i className="bi bi-search"></i>
              </button>
            </div>
        </div>

        <div class="col-lg-6 mx-auto">
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <div class="lead mb-4"><i className="bi bi-check2-circle btn btn-success"></i> Un Quitus Trouvé</div>
          </div>
          <div>
              <ul className="list-group">
                <li className="list-group-item">Numero quitus: 20250726KO-108982</li>
                <li className="list-group-item">NIF: 085137475A</li>
                <li className="list-group-item">Nom ou Raison Sociale: BEYOND TECHNOLOGY</li>
                <li className="list-group-item">Strııcture de Gestion: DID-CENTRE 5</li>
                <li className="list-group-item">Validité: 14/10/2025 au 14/01/2026</li>
              </ul>
            </div>
        </div>
      </div>
    </>
  );
}

export default App;
