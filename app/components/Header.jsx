import React from 'react'
import Image from 'next/image';

const Header = () => {
    return (
        <header className="bg-[#f8f9ee] p-4 flex justify-between items-center">
            <div className='relative w-120'>
                 <Image
                    src="/search.svg"
                    alt="search"
                    width={18}
                    height={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                    className="w-full text-black bg-white shadow-2xl font-light rounded-3xl pl-12 pr-4 py-2 focus:outline-none"
                    placeholder="Type Searching 'insights'"
                />
            </div>

            <div className='flex justify-end items-center gap-5'>
                <div className='bg-white flex text-black pt-2 pb-2 pl-3 pr-3 rounded-2xl gap-3 cursor-pointer'>
                    <Image src="/align.svg" alt='align' width={18} height={18} />
                    <div className='w-6 h-6 rounded-full overflow-hidden'>
                    <Image src="/profile.jpg" alt='profile' width={24} height={24}  />
                    </div>

                </div>

                <div>
                    <div className='bg-pink-600 cursor-pointer w-10 h-10 text-2xl flex items-center justify-center p-5 rounded-full'>+</div>
                </div>
            </div>
        </header>
    );
}

export default Header