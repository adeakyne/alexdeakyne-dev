import Nav from "./Nav"

function Header() {
    return (
        <header>
            <h1>Alex Deakyne</h1>
            <p className="tagline">
                {" "}
                Software Engineer. Inventor. Backend. Frontend. AI/ML Workflows.
            </p>
            <Nav />
        </header>
    )
}

export default Header
