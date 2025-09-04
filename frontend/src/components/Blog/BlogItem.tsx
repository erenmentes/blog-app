import { deleteBlogById } from '../../api/BlogApi';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const BlogItem = ({blog } : any) => {

  const navigate = useNavigate();

  const handleDelete = async (id : string) => {
    try {
      await deleteBlogById(id);
    } catch (error) {
      toast.error("Something went wrong.");
      return error;
    };
  };
  return (
    <div className="flex flex-col border border-zinc-700 rounded-lg p-4 shadow-2xl shadow-black text-white max-w-[400px] min-w-[200px] bg-zinc-900 h-full justify-between">
  <div>
    <h1 className="text-lg sm:text-xl md:text-2xl font-bold">{blog.title}</h1>
    <p className="text-gray-400 my-2">{blog.description}</p>
    <p className="text-xs text-gray-600">{blog.date}</p>
  </div>

  <div className="flex items-center justify-center gap-2 mt-4">
    <button
      onClick={() => handleDelete(blog._id)}
      className="bg-rose-600 py-1 px-2 rounded-full font-bold hover:cursor-pointer"
    >
      Delete
    </button>
    <button
      onClick={() => navigate(`/blogs/${blog._id}`)}
      className="bg-blue-600 py-1 px-2 rounded-full font-bold hover:cursor-pointer"
    >
      Update
    </button>
  </div>
</div>

  )
}

export default BlogItem