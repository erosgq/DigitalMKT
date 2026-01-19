import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth';
import { UserModel } from '../models/User';
import { createError } from './errorHandler';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
  };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('Token não fornecido', 401);
    }

    const token = authHeader.substring(7);
    const payload = AuthService.verifyToken(token);

    const user = await UserModel.findById(payload.userId);
    if (!user) {
      throw createError('Usuário não encontrado', 401);
    }

    req.user = {
      id: user.id,
      email: user.email,
      name: user.name,
    };

    next();
  } catch (error: any) {
    return res.status(401).json({
      success: false,
      error: {
        message: error.message || 'Token inválido',
      },
    });
  }
};
