import { useState } from "react";

function News() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!email) {
            setError("Por favor, insira um email válido.");
            setSuccess("");
            return;
        }

        setError("");
        setSuccess("Obrigado por se inscrever!");
        setEmail("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
            />

            <button className="btn" type="submit">
                Inscrever-se
            </button>

            {error && <p style={{ color: "red" }}>{error}</p>}
            {success && <p style={{ color: "green" }}>{success}</p>}
        </form>
    );
}

export default News;