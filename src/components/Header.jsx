import { Link } from "react-router-dom"

export default function Header() {
    return (
        <header className="app-header">
            <h1>#DIMBA</h1>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                </ul>
            </nav>
        </header>
    )
}