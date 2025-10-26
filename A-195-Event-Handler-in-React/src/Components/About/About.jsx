import React from 'react'

const About = () => {
    const  update  = () => {
        const upMsg = document.getElementById('msg-up');
        upMsg.innerText = "Tnx For Clicked"
    }
    return (
        <div>
            <h1 id='msg-up' >Hello Wrold </h1>
            <button onClick={update}> Click Me </button>
        </div>
    )
}

export default About