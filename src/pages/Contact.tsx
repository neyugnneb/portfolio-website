import landscape1 from "../assets/landscape1.jpeg"
import landscape2 from "../assets/landscape2.jpeg"
import landscape3 from "../assets/landscape3.jpeg"
import Polaroid from "../component/Polaroid"

export default function Contact() {
    return (
        <div className="flex flex-col items-center text-center min-h-[60vh]">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-semibold">Contact</h1>
            <p className="text-base sm:text-lg lg:text-4xl">Wanna connect? Feel free to contact me!</p>
            <p className="text-2xl">All of my socials are under @neyugnneb! My email is <a className="underline" href="mailto:bnguyen32@outlook.com">bnguyen32@outlook.com</a>.</p>
            <div className="mt-10 flex">
                <Polaroid src={landscape1} alt="Springfield, MA '24" angle="-rotate-5"></Polaroid>
                <Polaroid src={landscape2} alt="Chicago, IL '22" angle=""></Polaroid>
                <Polaroid src={landscape3} alt="Copley, OH '25" angle="rotate-3"></Polaroid>
            </div>
        </div>
    )
}