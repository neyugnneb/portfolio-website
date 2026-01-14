type props = {
    src: string
    alt: string
    angle: string
}

export default function Polaroid({src, alt, angle} : props) {
    return(
        <div className={`flex flex-col items-center bg-white p-2 shadow-2xl transition duration-250 hover:z-10 hover:scale-110 hover:rotate-0 ${angle}`}>
            <img src={src} alt={alt} className="size-48 sm:size-56 lg:size-100 h-auto"></img>
            <p className="text-black font-caveat text-lg sm:text-xl lg:text-5xl">{alt}</p>
        </div>
    )
}