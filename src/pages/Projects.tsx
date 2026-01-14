import ProjectShowcase from "../component/ProjectShowcase"
import voxelengine from "../assets/voxelenginess.png"
import loandefault from "../assets/loansss.png"
import movies from "../assets/moviesss.png"
import blackjack from "../assets/blackjackss.jpg"
import Skillpill from "../component/Skillpill"

export default function Projects() {
    return (
        <div className="flex flex-col items-center px-4 sm:px-6 mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">Projects</h1>
            <p className="text-base sm:text-lg lg:text-[20px]">A showcase of my technical projects.</p>

            <div className="grid lg:grid-cols-2 gap-6 mt-6 w-full max-w-6xl pb-10 justify-center">
                <ProjectShowcase name="3D Voxel Engine" src={voxelengine} link="https://github.com/neyugnneb/VoxelEngine" description="A 3D Voxel Engine 
                    that randomly generates terrain, trees, water, and blocks using Perlin noise. (a fancy way of saying Minecraft)">
                        <Skillpill name="C++"></Skillpill>
                        <Skillpill name="OpenGL"></Skillpill>
                    </ProjectShowcase>

                <ProjectShowcase name="AI Loan Default Model" src={loandefault} link="https://github.com/neyugnneb/loan-defaulting-predictor" description="A Random Forest AI model that predicts 
                whether a borrower will default on their loan or not.">
                    <Skillpill name="Python"></Skillpill>
                    <Skillpill name="pandas"></Skillpill>
                    <Skillpill name="Scikit-learn"></Skillpill>
                </ProjectShowcase>

                <ProjectShowcase name="nothing2watch" src={movies} link="https://github.com/neyugnneb/nothing2watch" description="A web app that recommends movies based on
                user input, recommending based on similarity and genre.">
                    <Skillpill name="React"></Skillpill>
                    <Skillpill name="TMDB API"></Skillpill>
                </ProjectShowcase>

                <ProjectShowcase name="Blackjack" src={blackjack} link="https://github.com/neyugnneb/blackjack-matlab" description="Led a team of four to make a game of Blackjack made in MATLAB, using
                a provided game engine from the instructors.">
                    <Skillpill name="MATLAB"></Skillpill>
                </ProjectShowcase>
            </div>
        </div>
    )
}