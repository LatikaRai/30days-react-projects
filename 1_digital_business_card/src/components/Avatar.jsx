
const Avatar = (props) => {
  return (
    <div className='h-[55vh] w-full'>
      <img className='h-full w-full object-center object-cover' 
      src={props.pic}
      alt="" 
      
      />
    </div>
  )
}

export default Avatar
