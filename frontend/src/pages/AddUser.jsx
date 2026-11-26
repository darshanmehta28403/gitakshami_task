import { useState } from "react"
import { postUser } from "../apis/user";

export const AddUser = () => {
  const [form, setForm] = useState({
    employeeCode: '',
    employeeName: '',
    email: '',
    department: '',
    status: '',
    mobile: ''
  });

  function changeFormData(e) {
    e.preventDefault();
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  async function submitForm(e){
    e.preventDefault();
    console.log(form);
    await postUser(form);
  }

  return (
    <form>
      <div>
        <label htmlFor="">Emp Code</label>
        <input type="text" name="employeeCode" value={form.employeeCode} onChange={(e) => changeFormData(e)} />
      </div>
      <div>
        <label htmlFor="">Emp Name</label>
        <input type="text" name="employeeName" value={form.employeeName} onChange={(e) => changeFormData(e)} />
      </div>
      <div>
        <label htmlFor="">email</label>
        <input type="email" name="email" value={form.email} onChange={(e) => changeFormData(e)} />
      </div>
      <div>
        <label htmlFor="">mobile</label>
        <input type="text" name="mobile" value={form.mobile} onChange={(e) => changeFormData(e)} />
      </div>
      <div>
        <label htmlFor="">department</label>
        <input type="text" name="department" value={form.department} onChange={(e) => changeFormData(e)} />
      </div>
      <div>
        <label htmlFor="">status</label>
        <input type="text" name="status" value={form.status} onChange={(e) => changeFormData(e)} />
      </div>
      <div>
        <button onClick={(e)=>submitForm(e)}>submit</button>
      </div>
    </form>
  )
}