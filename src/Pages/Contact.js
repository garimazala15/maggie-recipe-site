import { useState } from "react";
import "../App.css"

export default function Contact(){
    const[formData,setFormData]=useState({name:"",email:"",message:""});


    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});

    };

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("Thank you for contacting us,"+formData.name+"!");

    };

    return(
        <div className="contact-page">
        <div className="container">
            <h2 className="text-center text-warning fw-bold mb-4">Contact US</h2>
            <form className="mx-auto" style={{maxWidth:"400px"}} onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label fw-semibold">Name</label>
                    <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required></input>
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required></input>
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Message</label>
                    <textarea name="message" className="form-control" rows="3" value={formData.message} onChange={handleChange}></textarea>                
                    </div>

                    <button type="submit" className="btn btn-warning w-100 fw-bold text-dark">Submit</button>

            </form>
        </div>
        </div>
    );
}