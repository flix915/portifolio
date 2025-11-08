export default function Header() {
    return (
        <header className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
            <div className="container">
                <a className="navbar-brand fw-bold" href="#">Alan</a>


                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
                    <span className="navbar-toggler-icon"></span>
                </button>


                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item"><a className="nav-link" href="#projects">Projetos</a></li>
                        <li className="nav-item"><a className="nav-link" href="#testimonials">Depoimentos</a></li>
                        <li className="nav-item"><a className="nav-link" href="#contact">Contato</a></li>
                        <li className="nav-item"><a className="btn btn-outline-primary ms-3" href="#contact">Contrate-me</a></li>
                    </ul>
                </div>
            </div>
        </header>
    )
}