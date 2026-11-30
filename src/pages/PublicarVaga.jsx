import { useState } from "react";

function PublicarVaga() {
    const [formulario, setFormulario] = useState({
        empresa: "",
        cargo: "",
        salario: "",
        modelo: "",
        area: "",
        tipo: "",
        localização: "",
        sobre: ""
    });

    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState("");

    function alterarCampo(event) {
        const { name, value } = event.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    }

    function salvar() {
        setErro("");
        setMensagem("");

        const camposVazios = Object.values(formulario).some(
            (valor) => valor.trim() === ""
        );

        if (camposVazios) {
            setErro("Preencha todos os campos.");
            return;
        }

        setMensagem("Vaga publicada com sucesso!");

        console.log("Dados da vaga:", formulario);
    }

    return (
        <main className="publicar-vaga">
            <h1>Publicar Vaga</h1>

            <p>
                Preencha os dados abaixo para cadastrar uma nova oportunidade.
            </p>

            <form onSubmit={(event) => event.preventDefault()}>

                <div>
                    <label htmlFor="empresa">Empresa</label>

                    <input
                        type="text"
                        id="empresa"
                        name="empresa"
                        value={formulario.empresa}
                        onChange={alterarCampo}
                    />
                </div>

                <div>
                    <label htmlFor="cargo">Cargo</label>

                    <input
                        type="text"
                        id="cargo"
                        name="cargo"
                        value={formulario.cargo}
                        onChange={alterarCampo}
                    />
                </div>

                <div>
                    <label htmlFor="salario">Salário</label>

                    <input
                        type="text"
                        id="salario"
                        name="salario"
                        value={formulario.salario}
                        onChange={alterarCampo}
                    />
                </div>

                <div>
                    <label htmlFor="modelo">Modelo</label>

                    <select
                        id="modelo"
                        name="modelo"
                        value={formulario.modelo}
                        onChange={alterarCampo}
                    >
                        <option value="">Selecione</option>
                        <option value="Presencial">Presencial</option>
                        <option value="Híbrido">Híbrido</option>
                        <option value="Remoto">Remoto</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="tipo">Tipo de vaga</label>

                    <select
                        id="tipo"
                        name="tipo"
                        value={formulario.tipo}
                        onChange={alterarCampo}
                    >
                        <option value="">Selecione</option>
                        <option value="Estágio">Estágio</option>
                        <option value="Efetivo">Efetivo</option>
                        <option value="Meio Período">Meio Período</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="area">Área</label>

                    <select
                        id="area"
                        name="area"
                        value={formulario.area}
                        onChange={alterarCampo}
                    >
                        <option value="">Selecione</option>
                        <option value="Engenharia">Engenharia</option>
                        <option value="Design">Design</option>
                        <option value="Gestão">Gestão</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="localização">Localização</label>

                    <input
                        type="text"
                        id="localização"
                        name="localização"
                        value={formulario.localização}
                        onChange={alterarCampo}
                    />
                </div>

                <div>
                    <label htmlFor="sobre">Sobre a vaga</label>

                    <textarea
                        id="sobre"
                        name="sobre"
                        value={formulario.sobre}
                        onChange={alterarCampo}
                        rows="5"
                    />
                </div>

                {erro && (
                    <p className="mensagem-erro">
                        {erro}
                    </p>
                )}

                {mensagem && (
                    <p className="mensagem-sucesso">
                        {mensagem}
                    </p>
                )}

                <button
                    type="button"
                    onClick={salvar}
                >
                    Salvar Vaga
                </button>
            </form>
        </main>
    );
}

export default PublicarVaga;