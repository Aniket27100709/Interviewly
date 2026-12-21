const userModel=require("../models/user.model");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const blacklistModel=require("../models/blacklist.model");
const isProduction = process.env.NODE_ENV === "production";
const authCookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax"
};

async function registerUserController(req,res){
const {username,email,password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json({message:"All fields are required"});   
    }
    const isUserExist=await userModel.findOne({
        $or:[{username},{email}]
    });
    if(isUserExist){
        return res.status(400).json({message:"User already exists"});
    }
    const hash= await bcrypt.hash(password,10);
    const newUser=await userModel.create({
        username,
        email,
        password:hash
    });
    const token=jwt.sign({id:newUser._id,username:newUser.username},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.cookie("token",token,authCookieOptions);
    res.status(201).json({message:"User registered successfully", user:{id:newUser._id,username:newUser.username,email:newUser.email}});
}

async function loginUserController(req,res){
    const {email,password}=req.body;
    const user=await userModel.findOne({email});
    if(!user){
        return res.status(400).json({message:"Invalid email or password"});
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);
    if(!isPasswordValid){
        return res.status(400).json({message:"Invalid email or password"});
    }
    const token=jwt.sign({id:user._id,username:user.username},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.cookie("token",token,authCookieOptions);
    res.status(200).json({message:"User logged in successfully", user:{id:user._id,username:user.username,email:user.email}});
}

async function logoutUserController(req,res){
   const token=req.cookies.token;
   if(token){
      await blacklistModel.create({token});
   }
   res.clearCookie("token",authCookieOptions);
   res.status(200).json({message:"User logged out successfully"});
}

async function getMeController(req,res){
    const user=await userModel.findById(req.user.id);
    res.status(200).json({message:"User data retrieved successfully", user:{id:user._id,username:user.username,email:user.email}});
}

module.exports={registerUserController,loginUserController,logoutUserController,getMeController};