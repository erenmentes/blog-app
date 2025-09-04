import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { BlogCreateDto } from './dto/blog-create.dto';
import { BlogService } from './blog.service';
import { BlogEditDto } from './dto/blog-edit.dto';

@Controller('blogs')
export class BlogController {
    constructor(private blogService : BlogService) {}

    @Get('/all')
    getAllBlogs() { 
        return this.blogService.getAllBlogs();
    }

    @Post()
    createBlog(@Body() dto : BlogCreateDto) {
        return this.blogService.createBlog(dto);
    }

    @Get(':id')
    getBlogById(@Param('id') id : string) {
        return this.blogService.getBlogById(id);
    }
    @Patch(':id')
    editBlogById(@Param('id') id : string, @Body() dto : BlogEditDto) {
        return this.blogService.editBlogById(id,dto);
    }
    @Delete(':id')
    deleteBlogById(@Param('id') id : string) {
        return this.blogService.deleteBlogById(id);
    }
} 
