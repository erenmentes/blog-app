import { useEffect, useState } from 'react'
import type { IBlog } from '../../types/BlogType';
import { getAllBlogs } from "../../api/BlogApi";
import toast from 'react-hot-toast';
import BlogItem from './BlogItem';

const BlogList = () => {

  const [blogList, setBlogList] = useState<IBlog[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllBlogs();
        setBlogList(res);
      } catch (error) {
        toast.error("Something went wrong.");
        return error;
      };
    };
    fetchData();
  }, []);
  
  return (
    <div className='flex flex-col items-center bg-zinc-800 min-h-screen'>
      <h1 className="text-4xl sm:text-5xl md:text-6xl text-center font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-rose-500 text-transparent bg-clip-text my-8">All Blogs</h1>
      <div className="gap-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {blogList.map((b) => {
          return (
            <BlogItem blog={b} key={b._id}/>
          )
        })}
      </div>
    </div>
  )
}

export default BlogList