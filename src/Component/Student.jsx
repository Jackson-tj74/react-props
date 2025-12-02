function Student (props){
    return(
        <>
        <div className=" border px-2 py-2 bg-gray-300 ">
            <p>name:{props.name}</p>
            <p>age:{props.age}</p>
            <p>address:{props.address}</p>
            <p>isStudent:{props.age < "20" ? "yes" :"no"}</p>

        </div>
        </>
    )
}
export default Student;