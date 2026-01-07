"use client";

import Button from "../shared-components/Button";
import Values from "./Components/Values";

const About = () =>{
    return(
        <>
        <h1>About Us</h1>
        <Button buttonText="click me" variant="primary" onClickHandler={() => alert("Click was successful")}></Button>
        <Values/>
        </>
    );
};

export default About;