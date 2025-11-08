import { projects } from "../data/project"

export default function Projects() {
    return (
        <div id="projects">
            <div className="section-title text-center">
                <h2>Projetos recentes</h2>
                <p className="text-muted">Uma seleção de trabalhos que mostram meu stack e abordagem</p>
            </div>

            <div className="row">
                {projects.map(p => (
                    <div key={p.id} className="col-md-4 mb-4">
                        <div className="card card-project h-100">
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title">{p.title}</h5>
                                <p className="card-text text-muted">{p.description}</p>


                                <div className="mt-auto">
                                    <small className="text-muted">Tech: {p.tech.join(', ')}</small>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <a href={p.link} className="btn btn-sm btn-outline-primary">Ver</a>
                                        <a href="#contact" className="btn btn-sm btn-primary">Contato</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}