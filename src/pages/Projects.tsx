import ProjectShowcase from "../component/ProjectShowcase"
import voxelengine from "../assets/voxelenginess.png"
import loandefault from "../assets/loansss.png"
import movies from "../assets/moviesss.png"
import blackjack from "../assets/blackjackss.jpg"

export default function Projects() {
    return (
        <div className="flex flex-col items-center">
            <h1 className="text-6xl">Projects</h1>
            <p className="text-[20px]">A showcase of my technical projects.</p>

            <div className="grid grid-cols-2 gap-4 mt-4">
                <ProjectShowcase name="3D Voxel Engine" src={voxelengine} link="https://github.com/neyugnneb/VoxelEngine" description="A 3D Voxel Engine 
                    that randomly generates terrain, trees, water, and blocks using Perlin noise. (a fancy way of saying Minecraft)">1</ProjectShowcase>

                <ProjectShowcase name="AI Loan Default Model" src={loandefault} link="https://github.com/neyugnneb/loan-defaulting-predictor" description="A Random Forest AI model that predicts 
                whether a borrower will default on their loan or not.">1</ProjectShowcase>

                <ProjectShowcase name="nothing2watch" src={movies} link="https://github.com/neyugnneb/nothing2watch" description="A web app that recommends movies based on
                what the user has recently watched. Recommendations are based off of genre and similarity.">1</ProjectShowcase>

                <ProjectShowcase name="Blackjack" src={blackjack} link="https://github.com/neyugnneb/blackjack-matlab" description="Led a team of four to make a game of Blackjack made in MATLAB, using
                a provided game engine from the instructors.">1</ProjectShowcase>
            </div>
        </div>
    )
}