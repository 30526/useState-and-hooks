import { use } from "react"
import Friend from "./friend"

export default function Friends({ friendsPromise }) {
    const users = use(friendsPromise)
    return (
        <div className="card">
            <h3>Friends: {users[2].name}</h3>
            {
                users.map(friend => <Friend key={friend.id} friend={friend}></Friend>)
            }
        </div>
    )
}