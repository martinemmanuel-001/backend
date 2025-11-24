import member from "../members/member.js";
import { hashPassword, comparePassword } from "../pass/hash.js";

export const register = async (req, res) =>{
    try{
        const {firstName, lastName, password, mobileNumber, otherName } = req.body;
        if(!firstName|| !lastName || !mobileNumber || !otherName)
            return res
        .status(400)
        .json({ success: false, message: "please fill required info"});

        
        const existing = await member.findOne({mobileNumber});
        if(existing)
            return res
        .status(400)
        .json({success: false, message: "user already exist"});
        
        const hashed = await hashPassword(password);
        
        const newMember = await member.create({
            firstName,
            lastName,
            password: hashed,
            mobileNumber,
            otherName,
        });
        res
        .status(200)
        .json({
            success: true,
            message: "user created successfully"
        });
    } catch (err) {
        console.error(err.message);
    }
};
export const login = async(req, res) =>{
    try{
        const {mobileNumber, password} =req.body
        if (! mobileNumber|| !password)
            return res.status(400).json({success:false, message:"fill the required info"})


        const user = await member.findOne({mobileNumber});
        if (!user) return res.status(401).json({success:false, message:"member does not exist"});

        const isMatch = await comparePassword(password, user.password);
        if(!isMatch)
        return res
        .status(401)
        .json({success: false, message:"member does not exist"});
    res.status(200).json({success: true, message: "login successful"});
    }catch(err) {
    res.status(500).json({success: false, message: err.message});
    } };
