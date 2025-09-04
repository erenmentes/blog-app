import { useState } from 'react'
import toast from 'react-hot-toast';
import { createBlog } from '../api/BlogApi';
import { useNavigate } from 'react-router-dom';

const BlogCreatePage = () => {

    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [date, setDate] = useState<string>("");

    const navigate = useNavigate();

    const handleCreate = () => {
        try {
            if(title != "" && description != "" && date != ""){
                createBlog(title,description,date);
                toast.success("Blog created successfully!");
                setTitle("");
                setDescription("");
                setDate("");
                navigate("/");
            } else {
                toast.error("Do not leave anything empty.");
            };
        } catch (error) {
            toast.error("Something went wrong.");
            return error;
        };
    };

  return (
    <div className='flex flex-col items-center bg-zinc-800 min-h-screen text-white'>
        <h1 className="text-4xl sm:text-5xl md:text-6xl text-center font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-rose-500 text-transparent bg-clip-text my-8">Create Blog</h1>
        <form className='bg-zinc-900 p-4 rounded-lg flex flex-col shadow-2xl shadow-black border border-zinc-700 md:min-w-[500px]'>
            <div className="flex flex-col">
                <label className='text-lg sm:text-xl md:text-2xl my-2'>Title</label>
                <input type="text" className='border border-zinc-800 rounded-lg p-1' value={title} onChange={(e) => setTitle(e.target.value)}/>
            </div>
            <div className="flex flex-col">
                <label className='text-lg sm:text-xl md:text-2xl my-2'>Description</label>
                <textarea cols={40} rows={5} className='border border-zinc-800 rounded-lg p-1' value={description} onChange={(e) => setDescription(e.target.value)}/>
            </div>
            <div className="flex flex-col">
                <label className='text-lg sm:text-xl md:text-2xl my-2'>Date</label>
                <input type="text" className='border border-zinc-800 rounded-lg p-1' value={date} onChange={(e) => setDate(e.target.value)}/>
            </div>
            <button type='button' onClick={handleCreate} className='my-2 bg-blue-600 px-4 py-2 rounded-full mx-auto text-center hover:cursor-pointer'>Create</button>
        </form>
    </div>
  )
}

export default BlogCreatePage