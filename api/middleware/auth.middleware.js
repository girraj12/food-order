import jwt from "jsonwebtoken";

export const authenticateUser = (req,res,next)=>{

  const authHeader = req.headers.authorization;

  if(!authHeader){
    return res.status(401).json({message:"Token missing"});
  }

  const token = authHeader.split(" ")[1];

  try{

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET
    );

    req.user = decoded;

    next();

  }catch(err){
    res.status(403).json({message:"Invalid token"});
  }

};

export const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req.body, {
        abortEarly: false,   // return all errors
        allowUnknown: false, // disallow extra fields
      });

      if (error) {

        const errors = error.details.map(err => err.message);

        return res.status(400).json({
          status: false,
          message: "Validation Error",
          errors
        });
      }

      req.body = value; // sanitized data

      next();

    } catch (err) {
      res.status(500).json({
        status: false,
        message: "Internal Server Error"
      });
    }
  };
};
