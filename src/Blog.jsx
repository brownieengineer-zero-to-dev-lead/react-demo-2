import { useParams } from "react-router";

function Blog() {
    const params = useParams()
    console.log(params)
    const id = params.blogId
    return <div>
        <p>Blog: {id}</p>
    </div>
}

export default Blog