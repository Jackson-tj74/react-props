
import Navbar from "./Component/Navbar.jsx";
import Parent from "./Component/Parent.jsx";
import Student from "./Component/Student.jsx"

function App () {

  return (
   <>
  
      <Navbar />
         <div className="grid grid-cols-3  gap-x-4 gap-y-4 mx-2 my-2">
             <Student  name="jackson" age="20" address="nyabihake" isStudent={Boolean}/>
          <Student name="brown" age="19" address="kayonza" isStudent={Boolean} />
         <Student name="tuyikunde" age="18" address="kigali" isStudent={Boolean}/>
          
     <Parent />
</div>

    </>

  )
}

export default App
