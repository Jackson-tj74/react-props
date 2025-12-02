function Child (props){
    return(
        
        <>

        <p className="text-black text-center bg-gray-300">title:{props.title}</p> 
        <p>name:{props.name}</p>
        <p className="text-center">myInfo:{props.myInfo}</p>
        <p>favoriteColor:{props.favoriteColor}</p>
        </>


    )
}
export default Child;