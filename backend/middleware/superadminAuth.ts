import { Request, Response, NextFunction } from 'express';

export const superadminAuth = (req: Request, res: Response, next: NextFunction) => {
    const providedPass = req.headers['x-superadmin-pass'];
    const expectedPass = process.env.SUPERADMIN_PASS || 'togo1960@ind';

    if (!providedPass || providedPass !== expectedPass) {
        return res.status(401).json({ error: 'Accès refusé. Mot de passe Super Admin invalide.' });
    }

    next();
};
