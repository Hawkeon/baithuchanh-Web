import React, {useState} from "react";


function likeDis() {
  const [posts, setPosts] = useState([
    { id: 1, content: "Học ReactJS có khó không?", like: 0, dislike: 0 },
    { id: 2, content: "Props và State là gì?", like: 0, dislike: 0 },
    { id: 3, content: "Lập trình web có vui không?", like: 0, dislike: 0 }
  ]);

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, like: post.like + 1 }
        : post
    ));
  };

  const handleDislike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, dislike: post.dislike + 1 }
        : post
    ));
  };

  return (
    <div>
      
      {posts.map(post => (
        <div key={post.id} style={{border: "1px solid gray", padding: 10, marginBottom: 10}}>
          <p>{post.content}</p>
          <button onClick={() => handleLike(post.id)}>👍 {post.like}</button>
          <button onClick={() => handleDislike(post.id)}>👎 {post.dislike}</button>
        </div>
      ))}
    </div>
  );
}

export default likeDis;
