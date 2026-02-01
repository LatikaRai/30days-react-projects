import { Fragment, useState } from 'react'
import Avatar from './Avatar'
import Info from './Info'

const Card = ({profile}) => {
    const [size, setsize] = useState(false)
    function toggleSize(){
        setsize(prev=>!prev)
    }
  return (
    <div className='h-[90vh] w-[20vw] rounded-xl relative overflow-hidden bg-[#1C1C1C]'>
         
            <Avatar pic={profile.image}/>
            <Info height={size} func={toggleSize} name={profile.name} surname={profile.surname} role={profile.role} loc={profile.location} followers={profile.followers} following={profile.following} likes={profile.likes} bgColor={profile.bgColor} bgGradient={profile.bgGradient} about={profile.about} skills={profile.skills}/>   
        
      
    </div>
  )
}

export default Card
