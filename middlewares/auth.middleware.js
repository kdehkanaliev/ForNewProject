import jwt from "jsonwebtoken";

let authMiddleware = async (req, res, next) => {
  try {
    console.log(req.cookies);
    let access = req.cookies.access_token;
    let check = await jwt.verify(access, process.env.SECRET_KEY);
    console.log(check);
    if (!check) throw new Error("Data yo'q acces toeknda ");
    req.user = check;
    next();
  } catch (error) {
    throw error;
  }
};

export default authMiddleware;
