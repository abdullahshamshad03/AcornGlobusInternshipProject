import React from "react";
import Image from "next/image";

const Users = () => {
    const users = [
        { dp: "/dp/dp1.webp", name: "Armin A." },
        { dp: "/dp/dp2.jpg", name: "Eren Y." },
        { dp: "/dp/dp3.webp", name: "Mikasa A." },
    ];

    return (
        <div className="flex items-center justify-between w-full">

            <div className="flex items-center gap-3">

                {/* Plus Button */}
                <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 text-xl text-black cursor-pointer hover:bg-gray-100">
                    +
                </div>

                {/* User Pills */}
                {users.map((user, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-full cursor-pointer hover:bg-gray-100 transition"
                    >
                        <div className="relative w-6 h-6 rounded-full overflow-hidden">
                            <Image
                                src={user.dp}
                                alt={user.name}
                                fill
                                className="object-cover"
                            />
                        </div>

                        <span className="text-sm text-black whitespace-nowrap">
                            {user.name}
                        </span>
                    </div>
                ))}
            </div>

            <div className="flex items-center gap-3">
                <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 cursor-pointer hover:bg-gray-100">
                    <Image src="/setting.svg" alt="download" width={16} height={16} />
                </div>
                <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 cursor-pointer hover:bg-gray-100">
                    <Image src="/download.svg" alt="download" width={16} height={16} />
                </div>

                <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 cursor-pointer hover:bg-gray-100">
                    <Image src="/share.svg" alt="share" width={16} height={16} />
                </div>
            </div>
        </div>
    );
};

export default Users;
