import type { RequestHandler } from 'express';
import { Post } from '#models';

const hasRole = (...AllowRoles: string[]): RequestHandler => {
  return async (request, response, next) => {
    if (!request.user) {
      next(new Error('unauthorized', { cause: { status: 401 } }));
      return;
    }
    // console.log(request.user);
    const { id } = request.params;
    const { roles: userRoles, id: userId } = request.user;
    let post: InstanceType<typeof Post> | null = null;

    if (id) {
      post = await Post.findById(id);
      if (!post) {
        next(new Error('post not found', { cause: { status: 404 } }));
        return;
      }

      // request.post = post;
    }
    // console.log(post);
    if (userRoles.includes('admin')) {
      next();
    } else if (AllowRoles.includes('self')) {
      if (userId !== post?.author.toString()) {
        next(new Error('Not authorized', { cause: { status: 403 } }));
        return;
      }
      next();
      return;
    }

    // check for other roles
    if (
      !AllowRoles.some(role => {
        return userRoles.includes(role);
      })
    ) {
      next(new Error('Role not allowes', { cause: { status: 403 } }));
    }
    next();
  };
};

export default hasRole;
