
const Connections = (props) => {
  return (
    <div>
      <div className="flex items-center justify-between pt-2 pb-4">
            <div>
                <h1 className="text-2xl font-black">{props.following}</h1>
                <h2 className="text-sm font-semibold">Following</h2>
            </div>
            <div>
                <h1 className="text-2xl font-black">{props.followers}</h1>
                <h2 className="text-sm font-semibold">Followers</h2>
            </div>
            <div>
                <h1 className="text-2xl font-black">{props.likes}</h1>
                <h2 className="text-sm font-semibold">Likes</h2>
            </div>
        </div>
    </div>
  )
}

export default Connections
