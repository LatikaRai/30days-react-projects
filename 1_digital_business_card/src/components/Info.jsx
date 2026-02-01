import Button from "./Button"
import Connections from "./Connections"
import ExtraInfo from "./ExtraInfo"
import User from "./User"

const Info = (props) => {
  return (
    <div className={`${props.height==true ? 'h-[92.5vh]': 'h-[40vh]'} ${props.bgColor} ${props.bgGradient} w-full px-8 py-5 rounded-t-4xl z-10 absolute bottom-0 transition-all duration-100`} 
    >
        <User click={props.func} len={props.height} name={props.name} surname={props.surname} role={props.role} loc={props.loc} />
        <Connections followers={props.followers} following={props.following} likes={props.likes} />
        <Button/>
        <ExtraInfo about={props.about} skills={props.skills}/>
    </div>
  )
}

export default Info
