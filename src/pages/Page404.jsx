import { Link } from "react-router";

function Page404() {
    return (
        <main className="page-404">
            <div className="page-404__card">
                <span className="page-404__number">404</span>

                <h1>Página não encontrada</h1>

                <p>
                    Ops! A página que você está procurando não existe
                    ou foi movida.
                </p>

                <Link to="/home" className="btn">
                    Voltar para o início
                </Link>
            </div>
        </main>
    );
}

export default Page404;