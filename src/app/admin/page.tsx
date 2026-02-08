"use client"
import { supabase } from "@/utils/client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@supabase/supabase-js";





const page = () => {

    const [myuser, setMyUser] = useState<User | null>(null);
    const router = useRouter();

   
    useEffect(() => {
        (async () => {
        const { data: { user } } = await supabase.auth.getUser();
        console.log(user);
        if (user) {
        setMyUser(user);
        } else {
        router.push('/login');
        }
        })()
        }, [])


    // Handle sign-out
    const handleSignOut = async () => {
        const data = await supabase.auth.signOut();
        router.refresh();
        router.push('./login');
        } 


  return (
    <div className="min-h-screen bg-gray-100">
    <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-black">Admin Dashboard</h1>
            {myuser && (
                <div className="flex items-center space-x-4">
                    <span className="text-gray-600">Hello, <strong>{myuser.email}</strong></span>
                    <button
                        onClick={handleSignOut}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-900 transition"
                    >
                        Sign Out
                    </button>
                </div>
            )}
        </div>
    </nav>
    <main className="container mx-auto px-4 py-10">
        {myuser ? (
            <div className="bg-white p-6 rounded shadow-md">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome to the Admin Dashboard</h2>
                <p className="text-gray-600">
                    Here’s some secret content only visible to authenticated users.
                </p>
            </div>
        ) : (
            <div className="text-center">
                <p className="text-gray-600">Loading...</p>
            </div>
        )}
    </main>
</div>
  )
}

export default page