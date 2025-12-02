import Btn from "./Btn";


function Navbar (){
    return(
       <>
    <div className="flex items-center justify-between px-2 bg-blue-400 py-3">
        <h1 >logo</h1>
        <div className="flex items-center gap-x-2 w-2px h-2px">
           <Btn name="Register"/>
           <Btn name="Login"/>
            </div>
            </div>

        </>
    )
}
export default Navbar;