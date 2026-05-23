'use client'
import { authClient } from "@/lib/auth-client";
import { FaGithub, FaGoogle } from "react-icons/fa";

const RightSideBar = () => {
    const handleGoogleSignin= async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
        console.log(data);
    };
    const handleGithubSignin= async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        });
        console.log(data);
    };
    return (
        <div className=" space-y-3 ">
            <h1 className="text-lg font-bold ">Login With</h1>
            <div className="flex gap-2 flex-col p-3">
                <button className="btn border border-blue-400 text-blue-400" onClick={handleGoogleSignin}> <FaGoogle />
                    Login with google</button>
                <button className="btn" onClick={handleGithubSignin}><FaGithub /> Login with github</button>
            </div>
        </div>
    );
};

export default RightSideBar;