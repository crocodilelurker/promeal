import { Link } from "react-router-dom"
export function Navbar() {
    return (
        <div className="flex justify-between items-center">
            <div className=" p-5 text-5xl font-bold  hover: cursor-pointer hover:text-red-500 transition-all duration-1000">
                pr0meal.
            </div>
            <div className="text-xl font-bold text-teal-600">
                An app by Swagat Sahu
            </div>
            <div className="text-2xl text-bold p-5  flex gap-2">
                <div>
                    <Link to="/signup" ><button className="btn btn-neutral">Join</button></Link>
                </div>
                <div>
                    <Link to="/login" ><button className="btn btn-primary">Login</button></Link>
                </div>
            </div>
        </div>
    )
}