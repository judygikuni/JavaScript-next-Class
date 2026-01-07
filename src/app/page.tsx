'use client'
import Image from "next/image";
import Link from "next/link";
import useFetchUsers from "./hooks/userFetchUsers";

export default function Home() {

  const {users, loading, error} = useFetchUsers()
  return (
    <div className="">
      <div className="text-center">
      <h1 className="text-cyan-900 text-5xl">Intro to Next.js</h1>
      <p>We are learning TypeScript and Tailwind.css</p>

      <Link href={"/about"} className="text-red-950">About Us</Link>
      </div>
      <div>
        {loading && <h3>Loading ...</h3>}
        {error && <h3>{error}</h3>}
        <div className="grid grid-cols-5 ml-40 p-5 gap-5">
          {users.map(user=>[
            <div key={user.id} className="border border-green-950 p-3 ">
              <img alt={user.id+ "image"} src={user.image} width={200}/>
              <h3>First Name: {user.firstName}</h3>
              <h3>Last Name: {user.lastName}</h3>
              <h3>User Name:{user.userName}</h3>
              <h3>Age: {user.age}</h3>

            </div>
          ])}
        </div>

      </div>

    </div>
  );
}

