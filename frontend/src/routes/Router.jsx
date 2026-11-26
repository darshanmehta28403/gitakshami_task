import { Routes, Route } from "react-router-dom"
import { Dashboard } from "../pages/Dashboard"
import { Layout } from "../pages/Layout"
import { AddUser } from "../pages/AddUser"

export const Router = () => {
  return (
    <Routes>
      <Route path="/" Component={Layout}>
        <Route index Component={Dashboard}></Route>
        <Route path='/add' Component={AddUser}></Route>
      </Route>
    </Routes>
  )
}