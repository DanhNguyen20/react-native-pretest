const mongoose = require('mongoose');
const schema = new mongoose.Schema({order:{type:mongoose.Schema.Types.ObjectId,ref:'ProductionOrder',required:true},fromUser:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},toUser:{type:String,required:true,trim:true},shift:{type:String,enum:['shift_1','shift_2','shift_3'],required:true},goodQuantity:{type:Number,default:0,min:0},defectQuantity:{type:Number,default:0,min:0},pendingWork:String,issues:String,notes:String,createdAt:{type:Date,default:Date.now}},{timestamps:true});
module.exports=mongoose.model('ShiftHandover',schema);
