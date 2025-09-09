import Image from "next/image"

function UserCard({props}) {
    return (
        <div className="grid grid-cols-5 px-6 py-3">
            <span className="block col-span-1">
                <Image alt="pro-pic"/>
            </span>

            <span className="flex flex-col gap-1 col-span-3">
                <p className="font-semibold text-blue-500 text-lg">{props.name}</p>
                <p className="font-light text-blue-500 text-lg">{props.address}</p>
            </span>

            <span className="block col-span-1">
                <button className="rounded-md bg-blue-600 text-white px-2 py-2">Follow</button>
            </span>
            
        </div>
    )
}

export default UserCard;
