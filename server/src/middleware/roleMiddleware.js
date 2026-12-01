/**
 * Role Authorization Middleware
 * Restricts route access to users possessing one of the permitted roles.
 * Normalizes legacy 'user' role to 'customer'.
 *
 * @param  {...string} allowedRoles - e.g. 'customer', 'artisan', 'admin'
 */
export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401);
      return next(new Error('Authentication required before role authorization'));
    }

    const normalizedRole = req.user.role === 'user' ? 'customer' : req.user.role;
    const isPermitted =
      allowedRoles.includes(normalizedRole) || allowedRoles.includes(req.user.role);

    if (!isPermitted) {
      res.status(403);
      return next(
        new Error(
          `Access denied: role '${normalizedRole}' is not authorized for this resource`
        )
      );
    }

    next();
  };
};
