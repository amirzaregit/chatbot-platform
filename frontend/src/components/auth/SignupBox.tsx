'use client';

import { useActionState, useEffect, useState } from 'react';
import { signUpSendOtpAction } from '@/actions/auth';
import { signUpAction } from '@/actions/auth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const initState = {
    success: false,
    message: '',
};

export default function SignupBox() {
    const [sendOtpState, sendOtp, sendOtpIsPending] = useActionState(signUpSendOtpAction, initState);
    const [signupState, signUp, verifyIsPending] = useActionState(signUpAction, initState);
    const [step, setStep] = useState<'email' | 'otp'>('email');

    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")

    const router = useRouter();

    const handleSignUpAction = async (formData: FormData) => {
        formData.append("email", email);
        formData.append("password", password);

        return signUp(formData);
    };


    useEffect(() => {
        if(sendOtpState.message){
            if (sendOtpState.success){
                toast.success(sendOtpState.message)
                setStep("otp")
            }else{
                toast.error(sendOtpState.message)
            }
        }
    }, [sendOtpState.success, sendOtpState.message, router])

    useEffect(() => {
        if(signupState.message){
            if (signupState.success) {
                toast.success(signupState.message)
                router.push("/");
            }else{
                toast.error(signupState.message)
            }
        }
    }, [signupState.success, signupState.message, router]);

    return (
        <div className="flex justify-center max-w-md w-full p-6 rounded-3xl shadow bg-gray-100">
            <form className="w-full flex flex-col space-y-4">     
                {step=="email" && (
                    <>
                        <div className="w-full flex flex-col space-y-4 relative">
                            <input
                                className="rounded-3xl p-4 border border-gray-300 w-full"
                                placeholder="Email"
                                type="email"
                                name="email"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <input
                                className="rounded-3xl p-4 border border-gray-300 w-full"
                                placeholder="Submit password"
                                type="password"
                                name="password"
                                minLength={6}
                                required
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            {/* {sendOtpState.message && (
                                <p
                                    className={`px-4 text-xs mt-1 ${
                                        sendOtpState.success ? 'text-green-600' : 'text-red-600'
                                    }`}
                                >
                                    {sendOtpState.message}
                                </p>
                            )} */}
                        </div>

                        <button
                            disabled={sendOtpIsPending}
                            className="rounded-3xl p-4 bg-black text-white font-bold disabled:opacity-60"
                            type="submit"
                            formAction={sendOtp}
                        >
                            {sendOtpIsPending ? 'Sending...' : 'Next'}
                        </button>
                    </>
                )}

                {step=="otp" && (
                    <>
                        <div className="w-full">
                            <input
                                className="rounded-3xl p-4 border border-gray-300 w-full"
                                placeholder="Verification code"
                                type="tel"
                                name="otp"
                                minLength={4}
                                required
                            />

                            {/* {signupState.message && (
                                <p
                                    className={`px-4 text-xs mt-1 ${
                                        signupState.success ? 'text-green-600' : 'text-red-600'
                                    }`}
                                >
                                    {signupState.message}
                                </p>
                            )} */}
                        </div>

                        <button
                            disabled={verifyIsPending}
                            className="rounded-3xl p-4 bg-black text-white font-bold disabled:opacity-60"
                            type="submit"
                            formAction={handleSignUpAction}
                        >
                            {verifyIsPending ? 'Sending...' : 'Verify'}
                        </button>
                    </>
                )}
            </form>
        </div>
    );
}
