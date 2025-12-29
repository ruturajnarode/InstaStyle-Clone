const express = require("express");
const path = require("path");

const app = express();
const port = 3000;
const { v4: uuidv4 } = require("uuid");

const methodOverride = require("method-override");
app.use(methodOverride("_method"));



// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// EJS Setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const posts = [
  { 
    id: uuidv4(), 
    username: "rutu", 
    image: "https://loremflickr.com/320/240/forest", 
    caption: "Random forest image" 
  },
  { 
    id: uuidv4(), 
    username: "rahul", 
    image: "https://picsum.photos/300/200", 
    caption: "Some nature placeholder" 
  },
  { 
    id: uuidv4(), 
    username: "megha", 
    image: "https://source.unsplash.com/random/300x200", 
    caption: "Custom placeholder text" 
  }
];


// Routes
app.get("/", (req, res) => {
    res.render("home.ejs", { posts: posts });
});

app.get("/posts/:id/edit", (req, res) => {
    const { id } = req.params;
    const post = posts.find(p => p.id == id); // use double ==
    
    if(!post) {
        return res.send("Post not found");
    }

    res.render("edit", { post });
});


app.patch("/posts/:id", (req, res) => {
    const { id } = req.params;
    const { username, image, caption } = req.body;

    const post = posts.find(p => p.id === id);

    post.username = username;
    post.image = image;
    post.caption = caption;

    res.redirect("/");
});

app.delete("/posts/:id", (req, res) => {
    const { id } = req.params;
    const postIndex = posts.findIndex(p => p.id === id);    
    if (postIndex !== -1) {
        posts.splice(postIndex, 1);
    }
    res.redirect("/");
});

app.listen(port, () => {
    console.log("Server running on http://localhost:" + port);
});
         
