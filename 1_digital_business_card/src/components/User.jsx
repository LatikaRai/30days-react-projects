
const User = (props) => {
    
  return (
    <div>
      <h1 onClick={props.click} className="text-center text-4xl"><i className={`${props.len==true ? 'ri-arrow-down-s-line' : 'ri-arrow-up-s-line'} transition-all duration-300`}></i></h1>
        <h1 className="text-4xl font-black leading-6">{props.name}</h1>
        <h1 className="text-4xl font-black">{props.surname}</h1>
        <div className="flex items-center gap-6">
            <h2 className="text-lg font-bold">{props.role}</h2>
            <h2 className="text-sm font-bold"><i className="ri-map-pin-fill"></i>{props.loc}</h2>
        </div>
    </div>
  )
}

export default User
