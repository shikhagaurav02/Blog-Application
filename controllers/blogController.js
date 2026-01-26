import Blog from '../models/Blog.js';

//create blog
export const createBlog=async(req,res)=>{
    const {title,content}=req.body;
    try {
        const blog=await Blog.create({
            title,
            content,
            author:req.user
        });
        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({message:error.message});
        
    }
};

//get all blogs
export const getAllBlogs=async(req,res)=>{
    const blogs=await Blog.find().populate("author","name email");
    res.json(blogs);
};

//get single blog
export const getBlogById=async(req,res)=>{
    const blog=await Blog.findById(req.params.id).populate("author","name");

    if(!blog){
        return res.status(404).json({message:"Blog not found"});
    }

    res.json(blog);
};

//delete blog
export const deleteBlog=async(req,res)=>{
    const blog=await Blog.findById(req.params.id);

    if(!blog){
        return res.status(400).json({message:"Blog not found"});

    }

    if(blog.author.toString()!== req.user){
        return res.status(401).json({message:"Not authorized"});
    }

    await blog.deleteOne();
    res.json({message:"Blog deleted"});
};
