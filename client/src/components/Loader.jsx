
import { ClipLoader } from "react-spinners";




const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <ClipLoader size={50} color="grey" />
    </div>
  )
}

export default Loader
