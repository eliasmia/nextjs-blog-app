import Link from 'next/link'
import Image from 'next/image';
import ThemeToggle from './themeToggle';
import MobileMenu from './MobileManu';
import NavItem from './header/NavItem';




function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50  bg-black-800 p-6 bg-[#000]">
        <div className="flex items-center justify-between p-0 max-w-[1280px] mx-auto">
           <div className="logo">
             <Link href="/" className="flex items-center">
                <Image 
                    src="/images/Logo.svg" 
                    alt="Logo" 
                    width={84} 
                    height={31} 
                    priority 
                />
              </Link>
           </div>

            <div className="hidden md:flex items-center gap-10">
               <NavItem />
            </div> 
        

            <div className="hidden md:flex items-center gap-8">
                <ThemeToggle/>
                <Link href="/" prefetch={false} className="text-[17px] px-[20px] py-3 bg-[#2466F2] text-white rounded-[12px] ">Enroll now</Link>
            </div>

            <div className="md:hidden flex items-center gap-4">
                <MobileMenu />
            </div>

         

        </div>
 
    </header>  
  )
}

export default Header