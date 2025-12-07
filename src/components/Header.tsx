import Link from "next/link"
import Image from "next/image"
import ThemeSwitcher from "./ThemeSwitcher"

function Header() {
  return (
    <header className="header">
        <nav>
            
             
            <div className="logo"><Link href="/"><Image src="https://images-cdn.openxcell.com/wp-content/uploads/2024/07/24154156/dango-inner-2.webp" width={30} height={30} alt="Logo Next JS"/></Link></div>
            
            {/* <div className="logo"><Link href="/"><Image src="https://img.icons8.com/fluent-systems-filled/512/nextjs.png" width={30} height={30}/></Link></div> */}
            
            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/posts">Posts</Link>
              <Link href="/about">About</Link>
            </div>

            <ThemeSwitcher/>
        </nav>
    </header>
  )
}

export default Header
/*
55:47
*/