import { use } from "react"
import Post from "./single-post"
export default function post({ postPromise }) {
    const posts = use(postPromise)
    return (
        <div>
            <h2>All posts are here {posts.length}</h2>
            {
                posts.map(eachPost => <Post key={eachPost.id} eachPost={eachPost}></Post>)
            }
        </div>
    )
}