export class ApiReponse{
     constructor(data,statusCode, message){
        this.data= data,
        this.statusCode=statusCode,
        this.message=message
        this.success=true
     }
}