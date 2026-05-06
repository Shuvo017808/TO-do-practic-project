export default function Nav (){
    return (
        <>
        <nav className="bg-nav text-hero h-16 flex items-center justify-between px-4 ">
            <div>
                <img src="src/assets/components/hero.png" alt="Logo"  className="h-10 w-10"/>
            </div>
            <ul className="flex items-center p-4 m-4">
                <li className="p-4"><a href="home">Home</a></li>
                <li className="p-4"><a href="about">About</a></li>
                <li className="p-4"><a href="contact">Contact</a></li>
            </ul>
        </nav>
        </>
    )
}