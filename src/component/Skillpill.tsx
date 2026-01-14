type props = {
    name: string;
}

export default function Skillpill({name} : props) {
    return(<span className="bg-black/70 text-neutral-50 text-xs px-2 py-1 rounded-full">
        {name}
    </span>)
}