import { AuthProvider } from "./context/AuthContext"
import AppRoutes from "./routes/appRoutes"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
 
return (
    <>
      <AuthProvider>
        <AppRoutes/>
        <ToastContainer/>
        </AuthProvider>     
        
      
      
    </>

  )
}

export default App
