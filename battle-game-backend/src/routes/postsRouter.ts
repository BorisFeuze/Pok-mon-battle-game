import { Router } from 'express';
import { validateZod, authenticate, hasRole } from '#middlewares';
import { createPost, deletePost, getAllPosts, getSinglePost, updatePost } from '#controllers';
import { postSchema, querySchema, paramSchema } from '#schemas';

const postsRouter = Router();

postsRouter
  .route('/')
  .get(getAllPosts)
  .post(authenticate, hasRole('self', 'admin'), validateZod(postSchema, 'body'), createPost);
postsRouter.use('/:id', validateZod(paramSchema, 'params'));
postsRouter
  .route('/:id')
  .get(getSinglePost)
  .put(authenticate, hasRole('self', 'admin'), validateZod(postSchema, 'body'), updatePost)
  .delete(authenticate, hasRole('self', 'admin'), deletePost);

export default postsRouter;
