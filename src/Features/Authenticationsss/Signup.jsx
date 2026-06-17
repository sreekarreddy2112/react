import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const Signup = () => {
    let navigate = useNavigate()
    let [formData, setFormData] = useState({
        name: (""),
        password: (""),
        email: (""),
        mobile: ("")

    })
    let [errors, setErrors] = useState({
        nameError: (""),
        passwordError: (""),
        emailError: (""),
        mobileError: ("")
    })

    function handlechange(e) {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }
    let namePattern = /^[A-Z] [a-z]{7,}$/
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    let mobilePattern = /^\d{10}$/
    function handlesubmit(e) {
        e.preventDefault()
        let isvalid = true;
        let { name, password, email, mobile } = formData
        let newErrors = {
            nameError: (""),
            passwordError: (""),
            emailError: (""),
            mobileError: ("")
        }
        if (!namePattern.test(name)) {
            newErrors.nameError = "Please enter a valid username"
            isvalid = false
        }
        if (!passwordPattern.test(password)) {
            newErrors.passwordError = "please enter a valid password"
            isvalid = false;
        }
        if (!emailPattern.test(email)) {
            newErrors.emailError = "please enter the valid email"
            isvalid = false;

        }
        if (!mobilePattern.test(mobile)) {
            newErrors.mobileError = "please enter the valid mobile number"
            isvalid = false;
        }

    }
    setErrors(newErrors)
    
    if (isvalid) {
        alert("signup successful")
        navigate("/")
    }

    return (
        <>
            <div className="container mt-3">
                <div className="row">
                    <h1 className="mb-3"> SignUp Form</h1>
                    <form action="">
                        <div className="col-7">
                            <label htmlFor="">Username:</label>
                            <input type="text" className="form-control" name="name" value={formData.name} onChange={handlechange} />
                            <p className="text-danger">{errors.nameError}</p>
                        </div>
                        <div className="col-7">
                            <label htmlFor="">Password:</label>
                            <input type="password" className="form-control" name="password" value={formData.password} onChange={handlechange} />
                            <p className="text-danger" >{errors.passwordError}</p>
                        </div>
                        <div className="col-7">
                            <label htmlFor=""> Email:</label>
                            <input type="email" className="form-control" name="email" value={formData.email} onChange={handlechange} />
                            <p className="text-danger" >{errors.emailError}</p>
                        </div>
                        <div className="col-7">
                            <label htmlFor="">Mobile:</label>
                            <input type="text" className="form-control" name="mobile" value={formData.mobile} onChange={handlechange} />
                            <p className="text-danger" >{errors.mobileError}</p>
                        </div>
                        <button className="btn btn-success mt-3" onClick={handlesubmit}>change</button>
                    </form>
                </div></div>
        </>
    )
}