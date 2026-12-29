const mongoose = require('mongoose');
const schema = new mongoose.Schema({order:{type:mongoose.Schema.Types.ObjectId,ref:'ProductionOrder',required:true},workCenter:{type:mongoose.Schema.Types.ObjectId,ref:'WorkCenter'},reportedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},reason:{type:String,required:true,trim:true},startedAt:{type:Date,default:Date.now},endedAt:Date,durationMinutes:{type:Number,min:0},note:String,status:{type:String,enum:['open','closed'],default:'open'}},{timestamps:true});
module.exports=mongoose.model('StopEvent',schema);
