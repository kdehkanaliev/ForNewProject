let roleChecker = (roles) => {
  return (req, res, next) => {
    if (!req.user.role.includes(roles))
      throw new Error("Sizga kirishga ruhsat yoq");

    next();
  };
};

export default roleChecker;
