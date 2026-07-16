

import { Outlet } from "react-router-dom";



const AdminLayout = () => {
  return (
    <div>
        <h2>SIDEBAR</h2>
        <h2>TOP BAR</h2>
      <Outlet/>
    </div>
  )
}

export default AdminLayout
