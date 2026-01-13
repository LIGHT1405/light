import React, { useEffect, useState } from 'react'

function Signup() {

    const [fname, setFname] = useState("")
    const [lname, setLname] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [cpassword, setCpassword] = useState("")
    const [showPass, setShowpass] = useState(false)

    const [errors, setErrors] = useState({
        fname: "",
        lname: "",
        email: "",
        password: "",
        cpassword: "",
        general: "",
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        const newError = {
            fname: "",
            lname: "",
            email: "",
            password: "",
            cpassword: "",
            general: "",
        }

        if (!fname || !lname || !email || !password || !cpassword) {
            newError.general = "please fill all required fields";
        
            
        }

        if (fname && fname.length < 3) {
            newError.fname = "name cannot be lesser than 3 characters"
        }
        if (lname && lname.length < 3) {
            newError.lname = "name cannot be lesser than 3 characters"
        }

        if (password && password.length < 8) {
            newError.password = "password must not be lesser than 8 characters"
        }

        if (password !== cpassword) {
            newError.cpassword = "passwords do not match"
        }

        setErrors(newError)


    }



     useEffect(() => {
        if (Object.values(errors).some(error => error != "")) {
             const timer = setTimeout(() => {
            setErrors({
            fname: "",
            lname: "",
            email: "",
            password: "",
            cpassword: "",
            general: "",

        })
        }, 4000);
        return timer = clearInterval (timer)
            
        } }, [errors])
            
            



    return (
        <div style={{ backgroundColor: "green", width: "100vw", height: "100vh" }}>


            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='first name' value={fname} onChange={(e) => setFname(e.target.value)} />
                <p>{errors.fname}</p>

                <input type="text" placeholder='last name' value={lname} onChange={(e) => setLname(e.target.value)} />
                <p>{errors.lname}</p>

                <input type='email' placeholder='enter email' value={email} onChange={(e) => setEmail(e.target.value)} />

                <input type={showPass ? "text" : "password"} value={password} placeholder='password' onChange={(e) => setPassword(e.target.value)} />
                <p>{errors.password}</p>

                <input type={showPass ? "text" : "password"} value={cpassword} placeholder='password' onChange={(e) => setCpassword(e.target.value)} />
                <p>{errors.cpassword}</p>

                <button type='submit'>register</button>


                <input type='checkbox' checked={showPass} onChange={(e) => setShowpass(!showPass)} />

                <p>{errors.general}</p>

            </form>

        </div>

    )
}

export default Signup