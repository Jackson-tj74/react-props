function Btn(props){
    console.log(props)
    return(
        <>
        <button className={`${props.name === "Register" ? "bg-white" : "bg-black text-white"} px-1.5 rounded-md`}>{props.name}</button>
        </>
    )
}
export default Btn;