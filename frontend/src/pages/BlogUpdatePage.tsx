import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { editBlogById, getBlogById } from '../api/BlogApi';
import toast from 'react-hot-toast';
import type { IBlog } from '../types/BlogType';

const BlogUpdatePage = () => {

    const [blogDetails, setblogDetails] = useState<IBlog | null>(null);
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (id) {
                    const res = await getBlogById(id);
                    setblogDetails(res);
                } else {
                    alert("you have to enter a id.");
                    navigate("/");
                };
            } catch (error) {
                toast.error("Something went wrong.");
                return error;
            };
        };
        fetchData();
    }, []);

    const handleUpdate = async () => {
        if(id && blogDetails) {
          await editBlogById(id,blogDetails);
          toast.success("Blog updated successfully!");
          navigate("/");
        };
    };


    return (
        <div className='flex flex-col items-center bg-zinc-800 min-h-screen text-white'>
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-center font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-rose-500 text-transparent bg-clip-text my-8">Update Blog</h1>
            <form className='bg-zinc-900 p-4 rounded-lg flex flex-col shadow-2xl shadow-black border border-zinc-700 md:min-w-[500px]'>
                <div className="flex flex-col">
                    <label className='text-lg sm:text-xl md:text-2xl my-2'>Title</label>
                    <input type="text" className='border border-zinc-800 rounded-lg p-1' value={blogDetails?.title || ""} onChange={(e) => setblogDetails(prev => prev ? { ...prev, title: e.target.value } : prev)} />
                </div>
                <div className="flex flex-col">
                    <label className='text-lg sm:text-xl md:text-2xl my-2'>Description</label>
                    <textarea cols={30} rows={5} className='border border-zinc-800 rounded-lg p-1' value={blogDetails?.description || ""} onChange={(e) => setblogDetails(prev => prev ? { ...prev, description: e.target.value } : prev)}/>
                </div>
                <button type='button' onClick={handleUpdate} className='my-2 bg-blue-600 py-1 px-2 rounded-full mx-auto text-center hover:cursor-pointer'>Update</button>
            </form>
        </div>
    )
}

export default BlogUpdatePage