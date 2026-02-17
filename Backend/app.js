const express = require("express");
const app = express();
const cors=require("cors")
const port = 8080;

app.use(express.json());
app.use(cors())

let post=[
    {
        id:"ashu1122",
        name:"Ashu Singh",
        content:"My Self Ashu Singh"
    },
    {
        id:"ashu1133",
        name:"Anish Singh",
        content:"My Self Anish Singh"
    },
     {
        id:"ashu1144",
        name:"Ayush Singh",
        content:"My Self Ayush Singh"
    }, 
    {
        id:"ashu1155",
        name:"Aryan Singh",
        content:"My Self Aryan Singh"
    }
];


app.get("/post",(req,res)=>{
    res.json(post)
})

app.get("/post/:id",(req,res)=>{
    const {id}=req.params
    console.log("hello",id)
     const singlePost = post.find(p => p.id === id);
    if (singlePost) {
        res.json(singlePost);
    } else {
        res.status(404).json({ message: "Post not found" });
    }
})

app.post("/create", (req, res) => {
  const { name, content } = req.body;

  let random = Math.floor(Math.random() * 1000) + 1;

  const newPost = {
    id: `ashu${random}`,
    name: name,
    content: content
  };

  post.push(newPost);

  res.status(201).json({
    message: "Post created successfully",
    post: newPost
  });
});

app.delete("/post/:id",(req,res)=>{
    const {id}=req.params
     let newPosts = post.filter(p => p.id !== id);
     post = newPosts; // update array
     res.json({ message: "Post deleted successfully" }); // send response
})



app.patch("/post/:id", (req, res) => {
  const { id } = req.params;
  const { name, content } = req.body;

  const index = post.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  // 🔥 Only update changed fields
  if (name !== undefined) post[index].name = name;
  if (content !== undefined) post[index].content = content;

  res.json({
    message: "Post updated successfully",
    updatedPost: post[index]
  });
});





app.listen(port, () => {
    console.log("App is Listening on port", port);
});
