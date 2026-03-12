import { Request, Response, NextFunction } from 'express';
import { User, usersDB } from '../models/user.model';

export const getAllUsers = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json(usersDB);
  } catch (error) {
    next(error);
  }
};

export const getUserById = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const user = usersDB.find(u => u.id === id);
    
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const createUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ message: 'Name y email son requeridos' });
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      createdAt: new Date()
    };
    
    usersDB.push(newUser);
    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
};

export const updateUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    
    const userIndex = usersDB.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    
    if (name) usersDB[userIndex].name = name;
    if (email) usersDB[userIndex].email = email;
    
    res.status(200).json(usersDB[userIndex]);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userIndex = usersDB.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    
    const deletedUser = usersDB.splice(userIndex, 1)[0];
    res.status(200).json({ message: 'Usuario eliminado', user: deletedUser });
  } catch (error) {
    next(error);
  }
};
