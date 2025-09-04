import { Injectable } from '@nestjs/common';
import { BlogDto } from './dto/blog.dto';
import { Blog } from 'src/schemas/blog.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { BlogEditDto } from './dto/blog-edit.dto';

@Injectable()
export class BlogService {
    constructor(@InjectModel(Blog.name) private blogModel: Model<Blog>) {}

    async getAllBlogs() {
        return this.blogModel.find();
    };

    async createBlog(dto) {
        return this.blogModel.create(dto);
    };

    async getBlogById(id) {
        return this.blogModel.findById(id);
    };

    async editBlogById(id : string,dto : BlogEditDto) {
       return this.blogModel.findByIdAndUpdate(id,dto,{ new: true });
    };

    async deleteBlogById(id) {
       return this.blogModel.findByIdAndDelete(id);
    };

}
