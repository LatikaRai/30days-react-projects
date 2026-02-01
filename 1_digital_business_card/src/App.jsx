import Card from './components/Card'

const App = () => {
  const profiles = [
  {
    id: 1,
    name: "James",
    surname: "Color",
    role: "Designer",
    location: "New York",
    followers: "96K",
    following: 542,
    likes: "100K",
    about: "Minimalist designer focused on clean visuals and bold typography.",
    skills: ["Figma", "Adobe XD", "Branding", "UI Design"],
    bgColor: "#4281AA",
    bgGradient: "bg-linear-to-t from-[#4281AA] to-[#FFEDA3]",
    image: "https://img.freepik.com/free-photo/happy-young-woman-standing-isolated-white-wall_171337-18037.jpg?semt=ais_hybrid&w=740&q=80"
  },
  {
    id: 2,
    name: "Ava",
    surname: "Stone",
    role: "UI Engineer",
    location: "San Francisco",
    followers: "120K",
    following: 310,
    likes: "88K",
    about: "Bridging design and code to craft smooth user experiences.",
    skills: ["React", "Tailwind CSS", "JavaScript", "UI Engineering"],
    bgColor: "#E74F5E",
    bgGradient: "bg-linear-to-t from-[#E74F5E] to-[#FDDFC5]",
    image: "https://img.freepik.com/free-photo/humble-cute-blond-girl-looking-touched-flattered-smiling-pleased-thanking-something-standing-stylish-purple-shirt-against-white-background_176420-54808.jpg?semt=ais_hybrid&w=740&q=80"
  },
  {
    id: 3,
    name: "Liam",
    surname: "Brooks",
    role: "Product Designer",
    location: "London",
    followers: "75K",
    following: 420,
    likes: "64K",
    about: "Designing intuitive products backed by strong user research.",
    skills: ["Product Design", "UX Research", "Wireframing", "Prototyping"],
    bgColor: "#740607",
    bgGradient: "bg-linear-to-t from-[#740607] to-[#75A4BE]",
    image: "https://thumbs.dreamstime.com/b/portrait-handsome-teenager-white-background-young-man-portrait-handsome-cheerful-teenager-white-background-112856114.jpg"
  },
  {
    id: 4,
    name: "Mia",
    surname: "Fernandez",
    role: "UX Researcher",
    location: "Madrid",
    followers: "58K",
    following: 289,
    likes: "47K",
    about: "Turning user insights into meaningful design decisions.",
    skills: ["User Interviews", "Usability Testing", "Research Analysis"],
    bgColor: "#EBE5CD",
    bgGradient: "bg-linear-to-t from-[#EBE5CD] to-[#7A8B9B]",
    image: "https://img.freepik.com/free-photo/always-my-heart-smiling-young-woman-with-red-hair-feeling-touched-grateful-say-thank-you-feeling-heartfelt-standing-against-white-background_176420-45610.jpg?semt=ais_hybrid&w=740&q=80"
  },
  {
    id: 5,
    name: "Noah",
    surname: "Kim",
    role: "Frontend Developer",
    location: "Seoul",
    followers: "140K",
    following: 610,
    likes: "132K",
    about: "Frontend dev obsessed with performance and smooth animations.",
    skills: ["React", "GSAP", "Tailwind CSS", "JavaScript"],
    bgColor: "#BF1A42",
    bgGradient: "bg-linear-to-t from-[#BF1A42] to-[#CEDCFF]",
    image: "https://t3.ftcdn.net/jpg/03/34/63/74/360_F_334637495_AG7THjqcr2KHCsar73hiNa1HSsG6qWmr.jpg"
  },
  {
    id: 6,
    name: "Sophia",
    surname: "Rossi",
    role: "Visual Designer",
    location: "Milan",
    followers: "89K",
    following: 355,
    likes: "76K",
    about: "Crafting elegant visuals with a strong fashion influence.",
    skills: ["Visual Design", "Illustration", "Color Theory"],
    bgColor: "#CFD78C",
    bgGradient: "bg-linear-to-t from-[#CFD78C] to-[#700143]",
    image: "https://t3.ftcdn.net/jpg/02/11/85/38/360_F_211853826_fykEscofGvoemrJJl8ube7w0O2tccR17.jpg"
  },
  {
    id: 7,
    name: "Ethan",
    surname: "Walker",
    role: "Creative Director",
    location: "Toronto",
    followers: "210K",
    following: 820,
    likes: "198K",
    about: "Leading creative teams to build impactful brand stories.",
    skills: ["Creative Direction", "Brand Strategy", "Leadership"],
    bgColor: "#AF340B",
    bgGradient: "bg-linear-to-t from-[#AF340B] to-[#FADC82]",
    image: "https://img.freepik.com/premium-photo/portrait-smiling-teenage-boy-showing-thumb-up-white-background_495423-57051.jpg"
  },
  {
    id: 8,
    name: "Olivia",
    surname: "Patel",
    role: "Brand Strategist",
    location: "Mumbai",
    followers: "67K",
    following: 260,
    likes: "59K",
    about: "Helping brands connect with people through strong narratives.",
    skills: ["Brand Strategy", "Marketing", "Content Planning"],
    bgColor: "#1A3055",
    bgGradient: "bg-linear-to-t from-[#1A3055] to-[#C0CAFF]",
    image: "https://img.freepik.com/free-photo/sly-evil-genius-ginger-girl-makes-plans-scheming-something-with-devious-smile-looking-aside-thoughtful-has-idea-standing-white-background_176420-45684.jpg?semt=ais_hybrid&w=740&q=80"
  }
]

  return (
    <div className='w-full min-h-screen p-10 bg-black gap-10 flex flex-wrap items-center justify-between'>
      {profiles.map(profile => (
        <Card key={profile.id} profile={profile} />
      ))}
    </div>
  )
}

export default App
