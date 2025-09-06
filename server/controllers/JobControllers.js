
const adminModel = require("../models/Admin")
const jobModel = require("../models/Job")
const userModel = require("../models/User")
const path = require("path")

class JobControllers {

    // add job

    static addJob = async (req, res) => {
        try {
            const file =  req.files.jobimage
            const { jobtitle,companyname,jobdesignation,country,state,city,jobdescription,lastdate,joburl } = req.body
            const jobimage = Date.now()+file.name
            // res.status(200).json(jobimage)
            // res.send(req.body)
            const id = req.user.id

             // file mv
            
             if (req.files === null) {
                return res.status(400).json('file are not upload')
            }
            // return res.status(200).json(file)
            file.mv(path.join(path.dirname(__filename), '..', 'public', 'images', 'jobs', `${jobimage}`), err => {
                if (err) {
                    return res.status(400).json("file are not move")
                }
            })

            // find in user data 
            // res.status(200).json(id)
            const search = await userModel.find({ _id: id })
            // console.log(search)
            if (search.length > 0) {
                const result = await jobModel({ jobtitle,companyname,jobdesignation,country,state,city,jobdescription,lastdate,joburl,jobimage,useremail:search[0].email ,user: id })
                result.save()
                return res.status(200).json(result)
            }
            const adminData = await adminModel.find({ _id: id })
            const result = await jobModel({ jobtitle,companyname,jobdesignation,country,state,city,jobdescription,lastdate,joburl,jobimage,useremail:adminData[0].email, user: id })
            result.save()
            res.status(200).json(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // Delete job by user

    static deleteJob = async (req, res) => {
        try {
            // res.send(req.params.id)
            const result = await jobModel.findByIdAndDelete(req.params.id)
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // persnol job by user

    static persnolJob = async (req, res) => {
        try {
            // find with id
            const result = await jobModel.find({ user: req.user.id })
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }

    }

    // all job for admin

    static allJob = async (req, res) => {
        try {
            const result = await jobModel.find()
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // update job by user(potanu j keri shake mate)

    static updateJob = async (req, res) => {
        try {
            const { job_title, company_name, job_designation, country, state, city, job_description, job_image, job_url, job_date, expiredate } = req.body
            const result = await jobModel.findByIdAndUpdate(req.params.id, { job_title, company_name, job_designation, country, state, city, job_description, job_image, job_url, job_date, expiredate })
            res.status(200).send(result)
        } catch (error) {
            res.status(400).send(error)
        }
    }

    // view user detail

    static viewUser = async (req, res) => {
        try {
            // res.send(req.params.id)
            const result = await userModel.find({_id:req.params.id})
            // res.send(result)
            // let id = ""

            if (result.length > 0) {
                // id = result.user
                return res.status(200).json(result)
            }
            // id = result.admin
            // res.send(id)
            const results = await adminModel.find({_id:req.params.id})
            res.status(200).json(results)

        } catch (error) {
            res.status(400).send(error)
        }
    }

    // Accept job by admin(in-active --> active)

    static acceptJob = async (req, res) => {
        try {

            const result = await jobModel.findByIdAndUpdate(req.params.id, { status: "active" })
            res.status(200).send(result)

        } catch (error) {
            res.status(400).send(error)
        }
    }

    // show single job
    static findJobById = async(req,res) => {
        try{
            const result = await jobModel.find({_id:req.params.id})
            res.send(result)
        }catch(error){
            res.send(error)
        }
    }

}

module.exports = JobControllers 