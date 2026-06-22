import { NavLink } from "react-router"

function Home() {
    return <div>
        <p>Home</p>
        <p>username: xxx</p>
        <NavLink to="/about">
            กดเพื่อไป About
        </NavLink>
        <NavLink to="/setting">
            กดเพื่อไป Setting
        </NavLink>
    </div>
}

export default Home