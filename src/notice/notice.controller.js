import NoticeServices from "./notice.service.js"
import cloudinary  from "../config/cloudinaryConfig.js";


class NoticeControllers{
    static async createNotice(req,res,next){
        try{
             const file = req?.files.noticeUrl[0]
             console.log(file)
                        if (file) {
                           const upload= await cloudinary.uploader.upload(file.path,{
                            folder:'notices'
                           })
                           req.body.noticeUrl = upload.secure_url
                           
                        }
            const newNotice= await NoticeServices.createNotice(req.body)
            res.status(201).json(newNotice)
        }catch(err){
            
            next(err)
        } 
    }
    static async getAllNotices(req,res,next){
        try{
            const notices= await NoticeServices.getAllNotices()
            res.status(200).json(notices)
        }catch(err){
            next(err)
        }
    }
    static async getNoticeById(req,res,next){
        try{
            const {id}= req.params
            const notice= await NoticeServices.getNoticeById(parseInt(id))
            res.status(200).json(notice)
        }catch(err){
            next(err)
        }
    }
    static async updateNotice(req,res,next){
        try{
            const {id}= req.params
            const file = req?.files.noticeUrl?.[0]
            if (file) {
               const upload= await cloudinary.uploader.upload(file.path,{
                folder:'notices'
               })
               req.body.noticeUrl = upload.secure_url
            }
            const updatedNotice = await NoticeServices.updateNotice(parseInt(id), req.body);
            res.status(200).json(updatedNotice);
        } catch (err) {
            next(err);
        }
    }
    static async deleteNotice(req,res,next){
        try{
            const {id}= req.params
            const deletedNotice = await NoticeServices.deleteNotice(parseInt(id))
            res.status(200).json(deletedNotice)
        }catch(err){
            next(err)
        }
    }
}

export default NoticeControllers