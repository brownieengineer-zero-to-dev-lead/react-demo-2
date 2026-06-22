import { useState } from "react"
import { NavLink } from "react-router"

function Setting() {
    const [name, setName] = useState("")

    function updateName(e) {
        setName(e.target.value)
    }
    return <div>
        <p>Setting - Name</p>
        <input type="text" placeholder="username" value={name} onChange={(e) => updateName(e)} />
        <NavLink to="/home">
            กดเพื่อไป Home
        </NavLink>
    </div>
}

export default Setting