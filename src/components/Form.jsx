import React from 'react'
import { useState,useEffect } from 'react';
import { createPost, updateData as updatePostAPI } from '../postAPI';

export const Form = ({data, setData, updateData, setUpdateData}) => {

    const [addData, setAddData] = useState({
        title: "",
        body: ""
    });

    let isEmpty = Object.keys(updateData).length === 0;

useEffect(() => {
    updateData && setAddData({
        title: updateData.title || "",
        body: updateData.body || "",
    });
}, [updateData]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAddData(prevData => ({ ...prevData, [name]: value }));
    };  



    const addPostData = async () => {
      const res = await  createPost(addData); 
      
      console.log("Response:", res);
      
      if (res.status === 201) {
        setData([...data, res.data]);
        setAddData({ title: "", body: "" });
      }
    };

    const updatePostData = async () => {
        //update post logic here
       try {
        console.log("Updating post with data:", updateData);

        if (!updateData.id) {
            console.error("Error: updateData.id is undefined!", updateData);
            return;
        }

        const res = await updatePostAPI(updateData.id, addData);
       console.log("Update response:", res);
if (res.status === 200) {
       setData((prevData) =>{
        console.log(prevData);
        return prevData.map((curElem) => {
            return curElem.id === updateData.id ? res.data : curElem;
        });
       });
        setAddData({ title: "", body: "" });
        setUpdateData({});
       }
      } catch (error) {
        console.error("Update error:", error);
       }
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const action = e.nativeEvent.submitter.value;
        if(action === "Edit"){
            updatePostData();
        } else {
            addPostData();
        }
    }
    
    return (

      <> 
          <form onSubmit={handleFormSubmit}>
              <div>
                  <label htmlFor="title"></label>
                  <input type="text"
                      autoComplete='off'
                      id='title'
                      name='title'
                      placeholder='Enter Title'
                      value={addData.title}
                      onChange={handleInputChange}
                  />  
              </div>

              <div>
                  <label htmlFor="body"></label>
                  <input type="text"
                      autoComplete='off'
                      id='body'
                      name='body'
            
                      placeholder='Enter body'
                      value={addData.body}
                      onChange={handleInputChange}
                  />  
              </div>
              <button type='submit' value= {isEmpty ? "Add" : "Edit"}>
               {isEmpty ? "Add" : "Edit"} 
                _Post</button>
          </form>
      </>
    )
}

export default Form