import { NavLink } from "react-router"

function About() {
    return <div>
        <p>About</p>
        <NavLink to="/home">
            กดเพื่อไป Home
        </NavLink>
    </div>
}

export default About