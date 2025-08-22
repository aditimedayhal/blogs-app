import axios from 'axios'
import React, { useState } from 'react'

export default function AddBlog() {
    const[formData,setFormData]=useState({title:"",content:""})
    const[message,setMessage] = useState("")
    const[error,setError] = useState("")
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

    const handleChange = (e) =>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }
    const handleSubmit = (e) =>{
        e.preventDefault()
        //console.log(formData)
        setMessage('')
        setError('')
        axios.post(API_BASE_URL+"/blogs",formData).then((response)=>{
            if(response.data.id){
                setMessage("Blog created with id: "+response.data.id)
            }
        }).catch((error)=>{
            setError("error in api: "+error.message)
        })
    }
  return (
    <div>
        <h1>Add blog</h1>
        <form onSubmit={handleSubmit}>
            <div className='mb-2'>
                <label htmlFor='title' className='form-label'>Blog title</label>
                <input type='text' name='title' value={formData.title} onChange={handleChange} className='form-control'/>
            </div>
            <div className='mb-2'>
                <label htmlFor='content' className='form-label'>Blog content</label>
                <textarea name='content' value={formData.content} onChange={handleChange} className='form-control'></textarea>
            </div>
            <div className='mb-2'>
                <button type='submit' className='btn btn-success'>Add Blog</button>
                <p className='text-success'>{message}</p>
                <p className='text-danger'>{error}</p>
            </div>
        </form>
    </div>
  )
}
