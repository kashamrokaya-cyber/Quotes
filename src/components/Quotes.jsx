import React, { useState } from 'react'
import { LuCopyMinus } from "react-icons/lu";
import { LuCopyCheck } from "react-icons/lu";


const Quotes = ({ q }) => {
    const [show, setShow] = useState(true);
    return (
        <>

            <figure key={q.id} className=" ml-10 mt-10 bg-gray-500 flex gap-1 ">

                        <figcaption className="flex items-center mt-6 space-x-3 rtl:space-x-reverse">
                            <img className="w-9 ml-3 h-9 rounded-full" src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/bonnie-green.png" alt="profile picture" />
                            <div className="flex items-center divide-x rtl:divide-x-reverse divide-default">
                                <cite className="pe-3 font-medium text-heading">{q.author}</cite>
        
                            </div>
                        </figcaption>
                <blockquote onClick={() => setShow(false)} className='w-full relative  ' >
                    <p className="text-2xl p-4 active:bg-blue-500 rounded-t-2xl font-semibold text-heading tracking-tight">"{q.quote}"</p>
                    <div className=' border-3'>
                        {/* {
                            show ? <LuCopyMinus className='absolute top-2 right-2 text-3xl' /> :
                                <LuCopyCheck className='absolute top-2 right-2 text-3xl' />
                        } */}
                        {
                            show ? <p className='absolute top-8 right-2 '> copy </p> : <p className='absolute top-8 right-2 ' >copied</p>
                        }
                    </div>
                </blockquote>
            </figure>


        </>
    )
}

export default Quotes