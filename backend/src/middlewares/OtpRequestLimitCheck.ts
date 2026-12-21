import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from '../presentation/statusCodes';
import { redisClient } from '../infrastructure/redis/redisClient';
import logger from '../../logger';

export default async function allowResendOtp(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const { email, id } = req.body;

  if (!email || !id) {
    res.status(StatusCodes.FORBIDEN).json({
      success: false,
      message: 'Invalid request',
    });
  }

  try {
    const key = `otp-limit-${email}-${id}`;

    const limit = await redisClient.get(key);

    if (!limit) {
      const multi = redisClient.multi();

      multi.set(key, 1);
      multi.expire(key, 600);

      await multi.exec();

      next();
    }

    if (limit && parseInt(limit) < 3) {
      await redisClient.incr(key);
      next();
    } else {
      res.status(StatusCodes.TOO_MANY_REQUESTS).json({
        success: false,
        message: 'Too many requests',
      });
    }
  } catch (error: unknown) {
    logger.error(error, error instanceof Error ? error.message : 'Something went wrong redis');
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'Something went wrong',
    });
  }
}

export const resendRateLimiter = async (req: Request, res: Response, next: NextFunction) => {
  //getting limit
  const email = req.body.email;
  const limitKey = `resend-email-${email}-limit`;

  console.log('Email', email);
  const limit = await redisClient.get(limitKey);

  console.log('Limit for the nth time', limit);

  if (!limit) {
    await redisClient.set(limitKey, 3);
    res.on('finish', () => {
      const originalJson = res.json;

      res.json = function (body) {
        if (body && typeof body === 'object') {
          body.limit = 3;
        }

        return originalJson.call(this, body);
      };
    });

    next();
  }

  if (limit && parseInt(limit) > 0) {
    const updatedLimit = parseInt(limit) - 1;
    await redisClient.set(limitKey, updatedLimit);

    res.on('finish', () => {
      const originalJson = res.json;
      res.json = function (body) {
        if (body && typeof body === 'object') {
          body.limit = updatedLimit;
        }
        return originalJson.call(this, body);
      };
    });
    next();
  }

  if (limit && parseInt(limit) === 0) {
    //set a register delete the limit after 1 hr or something,
    await redisClient.expire(limitKey, 60 * 60);
    res
      .status(StatusCodes.TOO_MANY_REQUESTS)
      .json({ success: false, message: 'Too many requests, please try ater 1 hr', limit });
  }
};
