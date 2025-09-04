import axios from "axios";
import type { IBlog } from "../types/BlogType";


export const getAllBlogs = async () : Promise<IBlog[] | any> => {
    try {
        const res = await axios.get("http://localhost:3000/blogs/all")
        return res.data;
    } catch (error) {
        console.error("Something went wrong on getAllBlogs func.")
        return error;
    };
};

export const createBlog = async (title : string,description : string, date : string) : Promise<string | any>  => {
    try {
        await axios({
            method : 'post',
            url : `http://localhost:3000/blogs/`,
            headers : {},
            data : {
                title,
                description,
                date
            },
        });
    } catch (error) {
        console.error("Something went wrong on createBlog func.")
        return error;
    };
};

export const getBlogById = async (id : string) : Promise<Object | any> => {
    try {
        const res = await axios.get(`http://localhost:3000/blogs/${id}`)
        return res.data;
    } catch (error) {
        console.error("Something went wrong on getBlogById func.")
        return error;
    };
};

export const editBlogById = async (id : string,blog : IBlog) : Promise<void | any> => {
    try {
        await axios({
            method : 'patch',
            url : `http://localhost:3000/blogs/${id}`,
            headers : {},
            data : {
                title : blog.title,
                description : blog.description
            },
        });
    } catch (error) {
        console.error("Something went wrong on editBlogById func.")
        return error;
    };
};

export const deleteBlogById = async (id : string) : Promise<string | any> => {
    try {
        await axios.delete(`http://localhost:3000/blogs/${id}`)
    } catch (error) {
        console.error("Something went wrong on deleteBlogById func.")
        return error;
    }
};


