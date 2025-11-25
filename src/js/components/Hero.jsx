import React from 'react';


const imagesTech = {
    hero: "https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
};

function Hero() {
    const heroStyle = {
        backgroundImage: `url(${imagesTech.hero})`,
        backgroundSize: 'contain',
        width: '100%',      // cover the entire div
        backgroundPosition: 'center', // center the image
        backgroundRepeat: 'no-repeat',
        height: '80vh',               // height of the hero section
        color: 'white',               // text color
        display: 'flex',              // flex to center content
        flexDirection: 'column',
        justifyContent: 'center',     // vertical centering
        alignItems: 'center',         // horizontal centering
        textAlign: 'center',
        padding: '0 20px',
    };



    return (
        <div style={heroStyle}>
            <div>
                <h1 className="display-5 fw-bold">Designing Digital Experiences That Inspire</h1>
                <p className="fs-3">We craft clean, engaging, and user-focused interfaces that bring ideas to life and deliver real value.</p>
                <button
                    className="btn btn-primary btn-lg"

                >Contact us </button>
            </div>
        </div>
    );
}

export default Hero;
