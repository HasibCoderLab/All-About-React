import React, { useState } from 'react'

const SubmitForm = () => {
    // ================ useStates ====================
    const [name, setName] = useState(" ");
    const [email, setEmail] = useState(" ");
    const [pass, setPass] = useState(" ");

    // Fuction 
    const submit = (e) => {
        e.preventDefault();
    }
    // ========= // Fuctions for inputs ============

    const nameText = (e) => {
        setName(e.target.value);
    }
    const emailText = (e) => {
        setEmail(e.terget.value);
    }

    const passText = (e) => {
        setPass(e.target.value);
    }


    return (
        <div>
            <form onSubmit={submit} className="bg-sky-700 p-10 space-y-3 ">
                <input onChange={nameText} type="text" placeholder="Name" name='text' className="block w-full p-2 border border-gray-300 " />
                <input onChange={emailText} type="password" placeholder="Password" name='password' className="block w-full p-2 border border-gray-300" />
                <input onChange={passText} type="email" placeholder="Email " name='email' className="block w-full p-2 border border-gray-300 rounded" />

                <input type="submit" value="submit" className="block w-full p-2 border bg-blue-950 border-gray-300 rounded-3xl  cursor-pointer " />

            </form>

        </div>
    )
}

export default SubmitForm