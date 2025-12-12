import { useEffect, useState } from "react";
import { getPosts, deletePost } from "../postAPI";
import Form from "./Form";
import "../App.css";

const Posts = () => {

    const [data, setData] = useState([]);
    const [updateData, setUpdateData] = useState({});

    useEffect(() => {
    getPostsData();
  }, []);
  console.log(getPosts());
  


  const getPostsData = async () => {
    const res = await getPosts();
    console.log(res.data);
    setData(res.data);
  }

  const handleDeletePost = async (id) => {
   try {
   const res = await deletePost(id);

    if(res.status === 200) {
      const newUpdatedData = data.filter((curElem) => {
        return curElem.id !== id;
      });
      setData(newUpdatedData);
    }
   } catch (error) {
    console.error("Error deleting post:", error);
   }
  }


  const handleUpdatePost = (curElem) => setUpdateData(curElem);

  return (
    <>  

    <section  className="section-form">
      <Form data={data} 
      setData={setData} 
      updateData={updateData}
      setUpdateData={setUpdateData}
      /> 
    </section>



    <section className="section-post">
      <ol>
        {data.map((curElem) => {
          const { id, title, body } = curElem;
          return (
            <li key={id}>
              <p>Title: {title}</p>
              <p>Body: {body}</p>
              <button onClick={() => 
                handleUpdatePost(curElem)
              }>
                Edit</button>
              
              <button className="btn-delete" onClick= {() =>
               
                handleDeletePost(id)}>
                Delete</button>
            </li>
          );
        })}
      </ol>
    </section>
    </>
  );
}

export default Posts;