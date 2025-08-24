"use client";

import { useRouter } from "next/navigation";

export default function RefreshButton({onClick}) {

    const router = useRouter();

    return (
        <button 
            className="bg-white text-gray-900 text-md font-medium rounded-full px-4 py-2 my-2"
            onClick={onClick}
        >
            নতুন উক্তি
        </button>
    );
};
