const mongoose=require('mongoose');


const feedbackSchema=new mongoose.Schema({
    deviceId:{type:String,required:true},
    feedback:{type:String,required:true},
    suggestions:{type:String},
    contact:{type:String}
},{timestamps:true});


const FEEDBACK=mongoose.model('FEEDBACK',feedbackSchema);

module.exports=FEEDBACK;