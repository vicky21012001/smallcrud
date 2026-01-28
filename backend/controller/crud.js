

const crudSchema = require('../models/crudSchema')

exports.createCrud = async(req,res)=>{
    try {
        const {name,age,address} = req.body
        const data = await crudSchema.create({name:name,age:age,address:address})
        if(data){
            return res.json({status:true,message:'create successfully'})
        }else{
            return res.json({status:false,message:'create failed'})
        }
        
    } catch (error) {
        console.log(error.message,'message')
        return res.json({status:false,message:'create something wrong'})
    }
}

exports.getCrud = async(req,res)=>{
    try {
      const data = await crudSchema.find({})
      if(data){
        return res.json({status:true,message:'get successfully',data:data})
      }else{
        return res.json({ status:false,message:'get failed'})
      }
        
    } catch (error) {
        console.log(error.message,'message')
        return res.json({status:false,message:'create something wrong'}) 
    }
}

exports.updateCrud = async(req,res)=>{
    try {

        console.log(req.body,'bodyyy')
        const {_id,name,address,age}= req.body

        const updateFields = {};
        if (name) updateFields.name = name;
        if (address) updateFields.address = address;
        if (age) updateFields.age = age;

        const data = await crudSchema.findOneAndUpdate(
            { _id: _id }, 
            { $set: updateFields }, 
            { new: true }
        );
    //    const data = await crudSchema.findOneAndUpdate({_id:_id},{$set:{name:name,address:address,age:age}},{new:true})
       if(data){
        return res.json({status:true,message:'update successfully'})
       }else{
        return res.json({status:false,message:'update failed!'})
       }

        
    } catch (error) {
        
        console.log(error.message,'message')
        return res.json({status:false,message:'create something wrong'}) 
    }
}

exports.deleteCrud = async(req,res)=>{
    try {
        const{_id}=req.body
        const data = await crudSchema.deleteOne({_id:_id})
        if(data){
            return res.json({status:true,message:'delete success'})
        }else{
            return res.json({status :false,message:'delete failed'})
        }

    } catch (error) {
        
        console.log(error.message,'message')
        return res.json({status:false,message:'create something wrong'}) 
    }
}