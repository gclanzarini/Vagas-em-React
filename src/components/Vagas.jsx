
import { useState } from "react";
import vagalist from "../data/vagas.js";
import VagaCard from "./VagaCard.jsx";

function Vagas() {

    // Guarda os filtros selecionados
    const [filtros, setFiltros] = useState({
        tipo: [],
        areaFiltro: [],
        localizacao: []
    });

    // Adiciona ou remove um filtro
    function alterarFiltro(campo, valor) {
        setFiltros((anteriores) => {

            const selecionados = anteriores[campo];

            if (selecionados.includes(valor)) {
                return {
                    ...anteriores,
                    [campo]: selecionados.filter(
                        (item) => item !== valor
                    )
                };
            }

            return {
                ...anteriores,
                [campo]: [...selecionados, valor]
            };
        });
    }

    // Limpa todos os filtros
    function limparFiltros() {
        setFiltros({
            tipo: [],
            areaFiltro: [],
            localizacao: []
        });
    }

    // Filtra as vagas
    const vagasFiltradas = vagalist.filter((vaga) => {

        // Filtro de tipo
        const filtroTipo =
            filtros.tipo.length === 0 ||
            filtros.tipo.includes(vaga.tipo);

        // Filtro de área
        const filtroArea =
            filtros.areaFiltro.length === 0 ||
            filtros.areaFiltro.includes(vaga.areaFiltro);

        // Filtro de localização
        const filtroLocalizacao =
            filtros.localizacao.length === 0 ||
            filtros.localizacao.includes(vaga.localizacao);

        // AND entre os grupos
        return filtroTipo && filtroArea && filtroLocalizacao;
    });

    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>

                    <span>
                        {vagasFiltradas.length} vagas - atualizado agora
                    </span>
                </div>

                {/* Lista de vagas */}
                {vagasFiltradas.length === 0 ? (
                    <p>Nenhuma vaga encontrada</p>
                ) : (
                    vagasFiltradas.map((vaga) => (
                        <VagaCard
                            key={vaga.id}
                            id={vaga.id}
                            empresa={vaga.empresa}
                            cargo={vaga.cargo}
                            area={vaga.area}
                            tipo={vaga.tipo}
                            areaFiltro={vaga.areaFiltro}
                            localizacao={vaga.localizacao}
                            sobre={vaga.sobre}
                            salario={vaga.salario}
                            modelo={vaga.modelo}
                            tempo={vaga.tempo}
                        />
                    ))
                )}
            </main>

            <aside>
                <div className="conteudo__header">
                    <h3>Filtros</h3>

                    <button
                        type="button"
                        id="btn-limpar"
                        onClick={limparFiltros}
                    >
                        limpar
                    </button>
                </div>

                {/* Tipo de vaga */}
                <div className="conteudo__filter">
                    <p>Tipo de vaga</p>

                    <label htmlFor="ck-efetivo">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-efetivo"
                            id="ck-efetivo"
                            checked={filtros.tipo.includes("Efetivo")}
                            onChange={() =>
                                alterarFiltro("tipo", "Efetivo")
                            }
                        />
                        Efetivo
                    </label>

                    <label htmlFor="ck-estagio">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-estagio"
                            id="ck-estagio"
                            checked={filtros.tipo.includes("Estágio")}
                            onChange={() =>
                                alterarFiltro("tipo", "Estágio")
                            }
                        />
                        Estágio
                    </label>

                    <label htmlFor="ck-meio">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-meio"
                            id="ck-meio"
                            checked={filtros.tipo.includes("Meio período")}
                            onChange={() =>
                                alterarFiltro("tipo", "Meio período")
                            }
                        />
                        Meio período
                    </label>
                </div>

                {/* Área */}
                <div className="conteudo__filter">
                    <p>Área</p>

                    <label htmlFor="ck-engenharia">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-engenharia"
                            id="ck-engenharia"
                            checked={filtros.areaFiltro.includes("Engenharia")}
                            onChange={() =>
                                alterarFiltro("areaFiltro", "Engenharia")
                            }
                        />
                        Engenharia
                    </label>

                    <label htmlFor="ck-design">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-design"
                            id="ck-design"
                            checked={filtros.areaFiltro.includes("Design")}
                            onChange={() =>
                                alterarFiltro("areaFiltro", "Design")
                            }
                        />
                        Design
                    </label>

                    <label htmlFor="ck-gestao">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-gestao"
                            id="ck-gestao"
                            checked={filtros.areaFiltro.includes("Gestão")}
                            onChange={() =>
                                alterarFiltro("areaFiltro", "Gestão")
                            }
                        />
                        Gestão
                    </label>
                </div>

                {/* Localização */}
                <div className="conteudo__filter">
                    <p>Localização</p>

                    <label htmlFor="ck-sp">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-sp"
                            id="ck-sp"
                            checked={filtros.localizacao.includes("São Paulo")}
                            onChange={() =>
                                alterarFiltro("localizacao", "São Paulo")
                            }
                        />
                        São Paulo
                    </label>

                    <label htmlFor="ck-sc">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-sc"
                            id="ck-sc"
                            checked={filtros.localizacao.includes("Santa Catarina")}
                            onChange={() =>
                                alterarFiltro("localizacao", "Santa Catarina")
                            }
                        />
                        Santa Catarina
                    </label>

                    <label htmlFor="ck-rs">
                        <input
                            className="filtro"
                            type="checkbox"
                            name="ck-rs"
                            id="ck-rs"
                            checked={filtros.localizacao.includes("Rio Grande do Sul")}
                            onChange={() =>
                                alterarFiltro("localizacao", "Rio Grande do Sul")
                            }
                        />
                        Rio Grande do Sul
                    </label>
                </div>
            </aside>
        </>
    );
}

export default Vagas;
