"use client"

import UserCard from "../quotesby/userCard";
const rom = {name:'Romel', address:'Uttara'};

function UserBox() {
    return (
        <div className="flex flex-col gap-2">
            <UserCard props={rom}/>
            
        </div>
    )
}

export default UserBox;
