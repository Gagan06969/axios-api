import axios from 'axios';

const postAPI = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
});

export const getPosts = () => {
  return postAPI.get('/posts');
}


//delete method
export const deletePost = (id) => {
  return postAPI.delete(`/posts/${id}`);
}

//Post method
export const createPost = (postData) => {
  return postAPI.post('/posts', postData);
};

//update method
export const updatePost = (id, updatedData) => {
  return postAPI.put(`/posts/${id}`, updatedData);
}

//patch method
export const patchPost = (id, patchedData) => {
  return postAPI.patch(`/posts/${id}`, patchedData);
};

export const updateData= (id,post) => {
  return postAPI.put(`/posts/${id}`, post);
}

export default postAPI;