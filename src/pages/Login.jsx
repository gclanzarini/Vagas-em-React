import { useState } from "react"
import { useNavigate } from "react-router"

function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    return (
        <main className="login-page">
            <div className="login-card">
                <div className="login-brand">
                    <h1>OpenBoard</h1>
                    <p>Encontre sua próxima oportunidade.</p>
                </div>

                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        console.log(email, password)
                        navigate("/home")
                    }}
                >
                    <h3>Entrar na sua conta</h3>

                    <div className="login-field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder="seu@email.com"
                        />
                    </div>

                    <div className="login-field">
                        <label htmlFor="password">Senha</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            id="password"
                            placeholder="Digite sua senha"
                        />
                    </div>

                    <button type="submit" className="login-button">
                        Entrar
                    </button>
                </form>

                <p className="login-footer">
                    Ainda não tem uma conta? <span>Cadastre-se</span>
                </p>
            </div>
        </main>
    )
}

export default Login