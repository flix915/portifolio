import tartaruga from '../assets/OIP.jpg';

export default function Hero() {
    return (
        <section className="py-5">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-7">
                        <h1 className="display-5 fw-bold">Olá, eu sou <span className="text-primary">o Alan</span></h1>
                        <p className="lead text-muted">Desenvolvedor Full‑Stack — eu construo aplicações web escaláveis e com foco em experiência do usuário.</p>


                        <ul className="list-unstyled d-flex gap-3 mb-4">
                            <li><a className="btn btn-primary btn-lg" href="#contact">Contrate-me</a></li>
                            <li><a className="btn btn-outline-secondary btn-lg" href="#projects">Ver projetos</a></li>
                        </ul>


                        <div className="d-flex gap-3 align-items-center mt-4">
                            <div>
                                <h5 className="mb-0">Disponível para:</h5>
                                <small className="text-muted">Freelance, contrato CLT, consultoria</small>
                            </div>
                        </div>
                    </div>


                    <div className="col-lg-5 text-center mt-4 mt-lg-0">
                        <img src={tartaruga} alt="Foto do desenvolvedor" className="hero-profile" width="220" height="220" />
                    </div>
                </div>
            </div>
        </section>
    )
}