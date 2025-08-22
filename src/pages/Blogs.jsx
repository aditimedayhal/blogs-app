import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Blog() {

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

  const[blogList,setBlogList] = useState([])
  const loadAllBlogs = async() =>{
    try{
      const response = await axios.get(API_BASE_URL+"/blogs")
      //console.log(response.data)
      setBlogList(response.data)
    }
    catch(error){
      console.error("Error in API: ",error)
    }
  }
  useEffect(()=>{
    loadAllBlogs()
  },[])

  const handleDelete = (id) =>{
    const result = confirm("are you sure that you want to delete")
    if(result){
      axios.delete(`${API_BASE_URL}/blogs/${id}`).then(()=>{
        loadAllBlogs()
      }).catch((error)=> console.error("delete error: "+error))
    }
  }

  return (
    <div>
      <h1>List of Blogs</h1>
      <table className='table'>
        <thead>
          <tr>
            <th>Blog title</th>
            <th>Blog Content</th>
          </tr>
        </thead>
        <tbody>
          {
            blogList.map((blog) => <tr key={blog.id}>
              <td>{blog.title}</td>
              <td>{blog.content}</td>
              <td>
                <Link to={blog.id} className='btn btn-warning me-2'>Edit</Link>
                <button onClick={()=>handleDelete(blog.id)} className='btn btn-danger'>Delete</button>

              </td>
            </tr>)
          }
        </tbody>
      </table>
    </div>
  )
}
