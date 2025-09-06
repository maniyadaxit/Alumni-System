const {spawn} = require('child_process')
const path  = require('path')



const db = "Alumni"
const ARCHIVE_PATH = path.join(__dirname,`${db}.gzip`) 



const backup_mongodb = () =>{
   const child= spawn('mongodump',[
      `--db=${db}`,
      `--archive=${ARCHIVE_PATH}`,
      '--gzip',
   ])

   child.stdout.on('data',(data)=>{
      console.log('stdout:\n',data);
   })
   child.stderr.on('data',(data)=>{
      console.log('stderr:\n',Buffer.from(data).toString());
   })
   child.on('error',()=>{
      console.log('error:\n',error)
   })
   child.on('exit',(code,signal)=>{
      if(code)console.log("error",code)
      else if(signal)console.log(signal)
      else console.log('successfully backup')
   })
}


//  mongodump --db=fileupload --archive='D:\java script\react\react_file_uploader\server\backup' --gzip

// restore data
// mongorestore --db=Alumni --archive='D:\Alumni\server\backup'/10-1-2022-11-48-29.gzip --gzip

module.exports = backup_mongodb