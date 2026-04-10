

import { v2 as cloudinary } from 'cloudinary'
import { EnvConfigurations } from '../utils/constants.js';
cloudinary.config({ 
  cloud_name: EnvConfigurations.CLOUDINARY_CLOUD_NAME, 
  api_key:EnvConfigurations.CLOUDINARY_API_KEY, 
  api_secret:EnvConfigurations.CLOUDINARY_API_SECRET,
});


export default cloudinary