import { Link } from 'react-router'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Depoimentos from '../components/Depoimentos'
import Vagas from '../components/Vagas'
import '../App.css'
import News from '../components/News'

function Home() {
    return (
        <div>
            <Header />

            <Hero
                title="Encontre a vaga que pode mudar sua carreira."
                subtitle="Oportunidades em tecnologia, empresas inovadoras e processos simples para encontrar seu próximo desafio."
            >
                <Link to="/publicar" className="btn cta">
                    Publicar Vaga - $299
                </Link>
            </Hero>

            <div className='conteudo'>
                <Vagas />
            </div>

            <Hero
                title="Vagas novas, toda quinta-feira"
                subtitle="resumo curto das melhores vagas direto no seu inbox"
            >
                <News />
            </Hero>

            <Hero
                title="Quem já usa o OpenBoard"
                subtitle="Depoimentos de recrutadores e candidatos que já fecharam vaga por aqui."
            >
                <Depoimentos />
            </Hero>

            <Footer />
        </div>
    )
}

export default Home