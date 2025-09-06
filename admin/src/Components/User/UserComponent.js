import React, { useContext, useEffect } from 'react';
import { useState } from 'react';
import AllContext from '../../Context/AllContext';
import AllUser from './AllUser';
import ManageUser from './ManageUser';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable'
import axios from 'axios';

export default function UserComponent() {
  const [showUser, setShowUser] = useState(true);
  const Context = useContext(AllContext)
  const [pdfData, setPdfData] = useState([])
  const [searchTerm2, setSearchTerm2] = useState("")
  const filterData = []
  const { Alluser, allUser, progress } = Context

  const downloadExcel = () => {
    const workSheet = XLSX.utils.json_to_sheet(filterData)
    const workBook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workBook, workSheet, "Student")
    // buffer
    let buf = XLSX.write(workBook, { bookType: "xlsx", type: "buffer" })
    // binary string
    XLSX.write(workBook, { bookType: "xlsx", type: "buffer" })
    // download
    XLSX.writeFile(workBook, "Student.xlsx")

  }

  const columns = [
    { title: "Fname", field: "fname" },
    { title: "Lname", field: "lname" },
    { title: "Gender", field: "gender" },
    { title: "Email", field: "email" },
    { title: "ERNO", field: "erno" },
    { title: "PASSYEAR", field: "passyear" },
    { title: "Depertment", field: "depertment" },
    { title: "Platform", field: "platform" },
    { title: "Workexp", field: "workexp" },
    { title: "COMPANYNAME", field: "companyname" },
    { title: "CITY", field: "city" },
    { title: "PHONE", field: "pno" },
  ]

  const downloadPDF = () => {
    const doc = new jsPDF()
    doc.text("Student Details", 20, 10)
    doc.autoTable({
      columns: columns.map(col => ({ ...col, dataKey: col.field })),
      body: filterData
    })
    doc.save("students.pdf")
  }

  useEffect(() => {
    Alluser()
    const getUSer = async () => {
      try {
        const result = await axios.get('http://localhost:8000/userdetailforcopy')
        console.log(result.data)
        setPdfData(result.data)
        pdfData.filter(value => {
          const date = new Date(value.passyear)
          if (searchTerm2 === "")
            return value
          else if (value.fname.toLowerCase().includes(searchTerm2.toLowerCase()) || value.lname.toLowerCase().includes(searchTerm2.toLowerCase()) || date.toString().includes(searchTerm2))
            return value
        }).map(value => {
          filterData.push(value)
        })
      } catch (error) {
        console.log(error)
      }
    }
    getUSer()
  }, [])



  return <>{progress === 100 && <div>
    <div className='d-flex justify-content-evenly flex-wrap mt-2'>
      <button to="/" className='btn btn-primary' onClick={() => { setShowUser(true) }}>All User</button>
      <button to="/" className='btn btn-warning' onClick={() => { setShowUser(false) }}>Manage User </button>

    </div>
    {
      showUser ? <>
        <h3 className='text-center my-5 text-secondary'>View All User</h3>
        <div className='text-center mt-2 '><button className='btn btn-warning mx-2' onClick={() => { downloadExcel() }}>Export to Excel </button>
          <button className='btn btn-primary' onClick={() => { downloadPDF() }}>Export to PDF </button>
          <input type="text" className="form-control my-3" placeholder="Search with (passing year or name)..." onChange={(event) => { setSearchTerm2(event.target.value) }} style={{ width: "30%", margin: "auto" }} />
        </div>
        <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
          {
            allUser.filter(value => {
              const date = new Date(value.passyear)
              if (searchTerm2 === "")
                return value
              else if (value.fname.toLowerCase().includes(searchTerm2.toLowerCase()) || value.lname.toLowerCase().includes(searchTerm2.toLowerCase()) || date.toString().includes(searchTerm2))
                return value
            }).map((value, index) => {
              filterData.push(value)
              console.log(filterData)
              return <>
                {value.status === "active" && < AllUser value={value} key={value._id} />}
              </>

            })
          }
        </div>
      </> : <>
        <h3 className='text-center my-5 text-secondary'>Manage User</h3>
        <div className='mt-5 d-flex flex-wrap justify-content-evenly'>
          {
            allUser.map((value, index) => {
              return <>
                {value.status === "in-active" && < ManageUser value={value} key={value._id} />}
              </>
            })
          }

        </div>
      </>
    }
  </div>}
  </>
}
