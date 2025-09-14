"use client"

import { useEffect, useState } from "react";
import UserCard from "../quotesby/userCard";
import { fetchUploaders } from "@/app/_lib/data-services";
const rom = {name:'Romel', address:'Uttara'};

function UserBox() {
    const [uploaders, setUploaders]= useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        async function loadUploaders () {
            const data = await fetchUploaders();
            setUploaders(data);
            console.log(data);
        }
        loadUploaders();
    },[]);

    return (
        <div className="flex flex-col gap-2">
            <UserCard props={rom}/>
        </div>
    )
}

export default UserBox;
