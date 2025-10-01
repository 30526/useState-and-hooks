import './App.css'
import Users from './Users'
import Counter from './counter'
import Batsman from './batsman'
import { Suspense } from 'react'
import Friends from './Friends'
import Post from './posts'


// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users').then(
//   res => res.json())

// const fetchFriends = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users")
//   return res.json()
// }

const fetchPost = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json()
}
function App() {
  // const friendsPromise = fetchFriends()
  const postPromise = fetchPost()
  return (
    <>

      <h1>Vite + React</h1>

      <Suspense fallback={<h4>Post are coming....</h4>}>
        <Post postPromise={postPromise}></Post>
      </Suspense>

      {/* <Suspense fallback={<h3>Loading...</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}

      {/* <Suspense fallback={<h3>Loading ...</h3>}>
        <Users  fetchUsers={fetchUsers}></Users>
      </Suspense> */}

      <Batsman></Batsman>
      <Counter></Counter>

    </>
  )
}

export default App
