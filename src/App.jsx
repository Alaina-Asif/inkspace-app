import { useState, useMemo } from "react";
import "./App.css";

const CATS = ["All","Tech","Data Science","Career","Life"];

const INITIAL_POSTS = [
  { id:1, title:"Why I Chose Data Science Over Pure Software Engineering", cat:"Data Science", author:"Alaina Asif", date:"Mar 10, 2025", readTime:"4 min", body:"When I started my Software Engineering degree at University of Chenab, I was fascinated by algorithms and systems. But the moment I ran my first Python data analysis, everything changed. Data tells stories — and I wanted to learn how to read them. Moving to Munich to study Engineering Physics & Data Science at Hochschule München was the boldest decision I've made, and the best one.", likes:24, comments:[{id:1,author:"Sara",text:"So inspiring! I'm on the same path 🌸"}], image:"📊", pinned:true },
  { id:2, title:"5 Python Libraries Every Data Science Beginner Must Know", cat:"Tech", author:"Alaina Asif", date:"Mar 5, 2025", readTime:"5 min", body:"Starting out in data science can be overwhelming. Here's the truth: you don't need to know everything. Focus on NumPy for numerical computation, Pandas for data manipulation, Matplotlib for visualizations, Scikit-learn for machine learning, and Seaborn for beautiful statistical plots. Master these five and you'll be dangerous.", likes:38, comments:[], image:"🐍", pinned:false },
  { id:3, title:"Moving from Pakistan to Germany — My Study Journey", cat:"Life", author:"Alaina Asif", date:"Feb 28, 2025", readTime:"6 min", body:"Packing your life into two suitcases and moving to a country where you barely speak the language — that's exactly what I did. Munich is beautiful, cold, and intimidating all at once. But the academic environment at Hochschule München is world-class. German public transport alone taught me more patience than any course.", likes:51, comments:[{id:1,author:"Zara",text:"You're so brave! 💪"},{id:2,author:"Ahmed",text:"Mashallah, inspiring!"}], image:"✈️", pinned:true },
  { id:4, title:"How to Build a Portfolio That Gets Noticed", cat:"Career", author:"Alaina Asif", date:"Feb 20, 2025", readTime:"3 min", body:"Recruiters spend 6 seconds on a CV. Six. Seconds. Your portfolio needs to be live, clean, and show real projects. Not tutorials — real things you built. Deploy on Vercel. Link your GitHub. Write good READMEs. Every project you ship publicly is a permanent interview that runs 24/7.", likes:42, comments:[], image:"💼", pinned:false },
];

let nextPostId = 5;
let nextCommentId = 10;

export default function App() {
  const [posts,    setPosts]   = useState(INITIAL_POSTS);
  const [cat,      setCat]     = useState("All");
  const [open,     setOpen]    = useState(null);   // post id
  const [writing,  setWriting] = useState(false);
  const [newTitle, setNewTitle]= useState("");
  const [newBody,  setNewBody] = useState("");
  const [newCat,   setNewCat] = useState("Tech");
  const [comment,  setComment] = useState("");

  const filtered = useMemo(()=>
    posts.filter(p=> cat==="All" || p.cat===cat)
         .sort((a,b)=> b.pinned - a.pinned)
  ,[posts,cat]);

  const activePost = posts.find(p=>p.id===open);

  const likePost = (id,e) => { e.stopPropagation(); setPosts(posts.map(p=> p.id===id ? {...p, likes:p.likes+1} : p)); };

  const addComment = () => {
    if (!comment.trim()) return;
    setPosts(posts.map(p=> p.id===open
      ? {...p, comments:[...p.comments,{id:nextCommentId++,author:"You",text:comment}]}
      : p
    ));
    setComment("");
  };

  const publishPost = () => {
    if (!newTitle.trim() || !newBody.trim()) return;
    setPosts([{ id:nextPostId++, title:newTitle, cat:newCat, author:"Alaina Asif", date:"Just now", readTime:"1 min", body:newBody, likes:0, comments:[], image:"✍️", pinned:false }, ...posts]);
    setNewTitle(""); setNewBody(""); setWriting(false);
  };

  if (activePost) return (
    <div className="wrapper">
      <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/>
      <div className="post-view">
        <button className="back-btn" onClick={()=>setOpen(null)}>← Back</button>
        <div className="post-hero">{activePost.image}</div>
        <span className="post-cat-badge">{activePost.cat}</span>
        <h1 className="post-big-title">{activePost.title}</h1>
        <div className="post-meta-row">
          <span>✍️ {activePost.author}</span>
          <span>📅 {activePost.date}</span>
          <span>⏱ {activePost.readTime} read</span>
          <button className="like-inline" onClick={(e)=>likePost(activePost.id,e)}>❤️ {activePost.likes}</button>
        </div>
        <p className="post-full-body">{activePost.body}</p>
        <div className="comments-section">
          <h3 className="comments-title">💬 Comments ({activePost.comments.length})</h3>
          {activePost.comments.map(c=>(
            <div key={c.id} className="comment-item">
              <span className="comment-author">{c.author}</span>
              <span className="comment-text">{c.text}</span>
            </div>
          ))}
          <div className="comment-input-row">
            <input className="comment-input" placeholder="Write a comment..." value={comment} onChange={e=>setComment(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addComment()} />
            <button className="comment-btn" onClick={addComment}>Post</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="wrapper">
      <div className="blob b1"/><div className="blob b2"/><div className="blob b3"/>
      <div className="blog-shell">
        <header className="blog-header">
          <div>
            <h1 className="blog-title">InkSpace ✍️</h1>
            <p className="blog-sub">Thoughts on tech, data science & life</p>
          </div>
          <button className="write-btn" onClick={()=>setWriting(!writing)}>
            {writing ? "✕ Cancel" : "+ Write Post"}
          </button>
        </header>

        {writing && (
          <div className="write-box">
            <input className="w-field" placeholder="Post title..." value={newTitle} onChange={e=>setNewTitle(e.target.value)} />
            <textarea className="w-field w-area" placeholder="Write your post..." value={newBody} onChange={e=>setNewBody(e.target.value)} />
            <div className="w-row">
              <select className="w-field w-sel" value={newCat} onChange={e=>setNewCat(e.target.value)}>
                {CATS.filter(c=>c!=="All").map(c=><option key={c}>{c}</option>)}
              </select>
              <button className="publish-btn" onClick={publishPost}>Publish →</button>
            </div>
          </div>
        )}

        <div className="cat-row">
          {CATS.map(c=><button key={c} className={`cat-btn ${cat===c?"active":""}`} onClick={()=>setCat(c)}>{c}</button>)}
        </div>

        <div className="posts-grid">
          {filtered.map(post=>(
            <div key={post.id} className="post-card" onClick={()=>setOpen(post.id)}>
              <div className="post-emoji">{post.image}</div>
              <span className="p-cat">{post.cat}</span>
              <h3 className="p-title">{post.title}</h3>
              <p className="p-excerpt">{post.body.slice(0,110)}...</p>
              <div className="p-footer">
                <span className="p-meta">{post.date} · {post.readTime} read</span>
                <div className="p-actions">
                  <button className="p-like" onClick={(e)=>likePost(post.id,e)}>❤️ {post.likes}</button>
                  <span className="p-comments">💬 {post.comments.length}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
