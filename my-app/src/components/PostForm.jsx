import React, { useEffect, useState } from 'react'
import { createPost, updatePost } from '../services/PostService'

const PostForm = ({posts,setPosts,editingPost,setEditingPost}) => {

    const [title,setTitle] = useState('')
    const [body,setBody] = useState('')


    useEffect(() => {
      if(editingPost){
         setTitle(editingPost.title)
         setBody(editingPost.body)
      }else{
        setBody('')
        setTitle('')
      }
    },[editingPost])



    const addPost = () => {
        createPost({title,body})
        .then((response) => {
            setPosts([...posts, response.data])
        })
        .catch((err) => {
            console.log(err);
        })
    }


    const editPost = () => {
        updatePost(editingPost.id,{title,body})
        .then((response) => {
            setPosts(posts.map((post) => post.id === editingPost.id ? response.data : post))
        })
        .catch((err) => {
            console.log(err);
            
        })
    }

    const handelSubmit = (e) => {
      e.preventDefault()

      if(editingPost){
         editPost()
      }else{
        addPost()
      }

      setBody('')
      setTitle('')
      setEditingPost('')
    }


  return (
    <form onSubmit={handelSubmit}>

        <div>
            Title
        </div>
        <input
         type='text'
         value={title}
         onChange={(e) => setTitle(e.target.value)}/>

         <div>Body</div>
         <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}/>

          <div>
            <button type='submit'>
                {editingPost ? 'Edit post' : 'Add post'}
            </button>
          </div>
    </form>
  )
}

export default PostForm