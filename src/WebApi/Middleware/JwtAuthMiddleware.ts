import { type ExpressMiddleware } from '@inversifyjs/http-express';
import { type NextFunction, type Request, type Response } from 'express';
import { injectable } from 'inversify';
import passport from 'passport';

@injectable()
export class JwtAuthMiddleware implements ExpressMiddleware {
  execute(request: Request, response: Response, next: NextFunction): void {
    passport.authenticate('jwt', { session: false })(request, response, next);
  }
}
