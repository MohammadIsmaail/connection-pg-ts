import User from "../Entities/user"

export const getDataMiddleware = (req:any,res:any)=>{
    res.send("Chal raha bb hai!");
}

export const postDataMiddleware =async (req:any,res:any)=>{
    const {name,email,password} = req.body;
    const data = User.create({name,email,password})
    const result = await data.save();
    res.send({name,email,password});
}

export const putDataMiddleware = (req:any,res:any)=>{
    res.send("Put data middleware called!");
}

export const deleteDataMiddleware = (req:any,res:any)=>{
    res.send("Delete data middleware called!");
}