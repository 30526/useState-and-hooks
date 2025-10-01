export default function Post({ eachPost }) {
    const { title, body } = eachPost
    return (
        <div className="card">
            <h3>Title: {title}</h3>
            <p>{body}</p>
        </div>
    );
}
