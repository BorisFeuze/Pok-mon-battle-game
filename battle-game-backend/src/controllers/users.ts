import type { RequestHandler } from 'express';
import { isValidObjectId } from 'mongoose';
import { User } from '#models';

export const getUsers: RequestHandler = async (_req, res) => {
  const users = await User.find().lean();
  res.json(users);
};

export const createUser: RequestHandler = async (req, res) => {
  const newUser = await await User.create(req.body);
  res.status(201).json(newUser);
};

export const getSingleUser: RequestHandler = async (req, res) => {
  const {
    params: { id }
  } = req;
  if (!isValidObjectId(id)) throw new Error('Invalid id', { cause: 400 });
  const user = await User.findById(id).lean();
  if (!user) throw new Error(`User with id of ${id} doesn't exist`, { cause: 404 });
  res.send(user);
};

export const updateUser: RequestHandler = async (req, res) => {
  const {
    params: { id }
  } = req;
  if (!isValidObjectId(id)) throw new Error('Invalid id', { cause: 400 });
  const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
  if (!updatedUser) throw new Error(`User with id of ${id} doesn't exist`, { cause: 404 });
  res.json(updatedUser);
};

export const deleteUser: RequestHandler = async (req, res) => {
  const {
    params: { id }
  } = req;
  if (!isValidObjectId(id)) throw new Error('Invalid id', { cause: 400 });
  const deletedUser = await User.findByIdAndDelete(id);
  if (!deletedUser) throw new Error(`User with id of ${id} doesn't exist`, { cause: 404 });
  res.json({ success: `User with id of ${id} was deleted` });
};
