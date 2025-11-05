import moongose from 'moongose';

export async function connectDB(){
    try{
        await mongoose.connect('mongodb+srv://Grupo-16:grupo16@cursadanodejs.ls9ii.mongodb.net/Node-js');
        console.log('Conexion exitosa a MongoDB');
    } catch(error){
        console.error('eeror al conectar a MongoDB:',error);
    }
}
