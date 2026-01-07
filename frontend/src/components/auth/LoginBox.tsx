'use client'

import { loginAction } from "@/actions/auth";
import Link from "next/link";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const initState = {
    success: false,
    message: '',
};

export default function LoginBox(){
    const router = useRouter()
    const [loginState, login, loginIsPending] = useActionState(loginAction, initState);

    useEffect(() => {
        if (loginState.message) {
            if (loginState.success) {
                toast.success(loginState.message);
                router.replace("/"); 
            } else {
                toast.error(loginState.message);
            }
        }
    }, [loginState.message, loginState.success, router]);

    return(
        <div className="flex justify-center max-w-md w-full p-6 rounded-3xl shadow bg-gray-100">
            <form action={login} className="w-full flex flex-col space-y-4 relative">
                <div className="w-full">
                    <input
                        className="rounded-3xl p-4 border border-gray-300 focus:outline-none w-full"
                        placeholder="Email"
                        type="email"
                        name="email"
                    />
                </div>

                <div className="w-full">
                    <input
                        className="rounded-3xl p-4 border border-gray-300 focus:outline-none placeholder:text-sm w-full"
                        placeholder="Password"
                        type="password"
                        name="password"
                        minLength={6}
                    />
                </div>

                <button className="rounded-3xl p-4 bg-black text-white font-bold" type="submit">
                    Login
                </button>
                <Link href={"/signup"} className="rounded-3xl p-4 border border-gray-300 bg-white font-bold text-center">
                    Signup
                </Link>
            </form>
        </div>
    )
}