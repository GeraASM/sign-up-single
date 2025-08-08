import { useState } from 'react'
import "./Learn.css";
import ImgWaring from "./ImgWarning";
import ErrorText from "./ErrorText";
function Learn() {
    const emailRegex = /^[\w\-\.]+@([\w-]+\.)+[\w-]{2,}$/;
    const [firstNameValue, setFirstName] = useState("")
    const [lastNameValue, setLastName] = useState("")
    const [emailValue, setEmail] = useState("")
    const [passwordValue, setPassword] = useState("")

    const [isErrorFirstName, setErrorFirstName] = useState(false);
    const [isErrorLastName, setErrorLastName] = useState(false);
    const [isErrorEmail, setErrorEmail] = useState(false);
    const [isErrorPassword, setErrorPassword] = useState(false);


    const validateForm = (e: any) => {
        e.preventDefault();
        (!firstNameValue) ? setErrorFirstName(true) : setErrorFirstName(false);
        (!lastNameValue) ? setErrorLastName(true) : setErrorLastName(false);
        (!emailRegex.test(emailValue)) ? setErrorEmail(true) : setErrorEmail(false);
        (!passwordValue || passwordValue.length < 8) ? setErrorPassword(true): setErrorPassword(false)
        
    }
    return (
        <section className="learn">
            <div className="learn__description">
                <h1 className="learn__title">Learn to code by watching others</h1>
                <p className="learn__text">See how experienced developers sove problems in real-time. Watching scripted tutorials is great, but understanding how developers think is invalueble.</p>
            </div>
            <div className="learn__promotion">
                <button className="learn__btn-try" type="button"><b className="learn__bold">Try it free 7 days</b> then $20/mo. thereafter</button>
                <form onSubmit={validateForm} action="/form" method="post" className="learn__form" noValidate>
                    <label>
                        <input 
                        onChange={(e) => setFirstName(e.target.value)} 
                        value={firstNameValue}
                        className={`${isErrorFirstName ? "input--error" : ""}`}
                        type="text" name="first-name" placeholder="First Name"/>
                        {isErrorFirstName && <ImgWaring />}
                        {isErrorFirstName && <ErrorText message="First Name cannot be empty" />}
                        
                    </label>
                    <label>
                        <input
                        onChange={(e) => setLastName(e.target.value)}
                        value={lastNameValue}
                        className={`${isErrorLastName ? "input--error" : ""}`}
                        type="text" name="last-name" placeholder="Last Name"/>
                        {isErrorLastName && <ImgWaring />}
                        {isErrorLastName && <ErrorText message="Last Name cannot be empty"/>}
                    </label>
                    <label>
                        <input 
                        onChange={(e) => setEmail(e.target.value)}
                        value={emailValue}
                        className={`${isErrorEmail ? "input--error" : ""}`}
                        type="email" name="email" placeholder="Email Address"/>
                        {isErrorEmail && <ImgWaring />}
                        {isErrorEmail && <ErrorText message="Looks like this is not an email" />}
                    </label>
                    <label>
                        <input 
                        onChange={(e) => setPassword(e.target.value)}
                        value={passwordValue}
                        className={`${isErrorPassword ? "input--error" : ""}`}
                        type="password" name="Password" placeholder="Password"/>
                        {isErrorPassword && <ImgWaring />}
                        {isErrorPassword && <ErrorText message="Passoword cannot be empty"/>}
                    </label>
                    <button className="learn__btn-free" type="submit">CLAIM YOUR FREE TRIAL</button>
                    <small className="learn__terms">By clicking the button, you are agreeing to our <button type="button" className="learn__terms--red">Terms and services</button></small>
                </form>
            </div>
        </section>

    )
}

export default Learn;