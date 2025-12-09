const fs=require('fs')
const path=require('path')
const Resume=require('../Models/Resume')
const upload=require('../middlewares/uploadMiddleware')


const uploadImages=async(req,res)=>{
    console.log("upload image req called")
    try {
        upload.fields([{name:'thumbnail'},{name:'profileImage'}])(req,res,async(err)=>{
            if(err){
                return res.status(400).json({message:"File Upload Failed",error:err.message})
            }
            const resumeId=req.params.id;
            const resume=await Resume.findOne({_id:resumeId,userId:req.user._id});
            if(!resume){
                res.status(404).json({message:"Resume Not Found or UnAuthorized"})
            }
            const uploadsFolder=path.join(__dirname,"..",'uploads')
            const baseUrl=`${req.protocol}://${req.get("host")}`
            const newThumbnail= req.files.thumbnail?.[0];
            const newProfileImage=req.files.profileImage?.[0];
            if(newThumbnail){
                if(resume.thumbnailLink){

                    const oldThumbnail=path.join(uploadsFolder,path.basename(resume.thumbnailLink))
                    if(fs.existsSync(oldThumbnail)){
                        fs.unlinkSync(oldThumbnail)
                    }
                }
                resume.thumbnailLink=`${baseUrl}/uploads/${newThumbnail.filename}`
            }
            if(newProfileImage){
                if(resume.profileInfo?.profilepreviewUrl){

                    const oldProfile=path.join(uploadsFolder,path.basename(resume.profileInfo.profilepreviewUrl));
                    if(fs.existsSync(oldProfile)){
                        fs.unlinkSync(oldProfile)
                        
                    }
                }
                resume.profileInfo.profilepreviewUrl=`${baseUrl}/uploads/${newProfileImage.filename}`
            }
            await resume.save();
            res.status(200).json({message:"resume Updated Successfully",thumbnailLink:resume.thumbnailLink,profilepreviewUrl:resume.profileInfo?.profilepreviewUrl})

        })



    } catch (error) {
        console.log("Error Uploading images  :: ",err);
        res.status(501).json({message:"Failed to upload Images",error:error.message})
        
    }
}
export default uploadImages;