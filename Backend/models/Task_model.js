const mongoose  = require('mongoose');

const taskSchema = new mongoose.Schema({
    tittle:{
        type:String,
        required:true,
        trim:true
    },
    description:{
        type:String,
        default:""
    },
    priority:{
        type:String,
        enum:['low', 'medium', 'high'],
        default:'medium'
    },
    completed:{
        type:Boolean,
        default:false
    },
    dueDate:{
        type:Date,
        default:null
    }
},{
    timestamps:true
});

const Task = mongoose.model('Task',taskSchema);

module.exports = Task;