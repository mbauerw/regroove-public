import Link from "next/link"
import Image from "next/image"

const Logo = () => {
  return (
    <div className="flex flex-row items-center gap-2 group hover:cursor-pointer ">
      <Link
        href="/"
        className="font-bold text-white py-1 px-3 rounded-full transition-colors shadow-lg"
      >
        <Image
          src="/regroove-logo-transparent.png"
          priority
          alt="ReGroove Logo"
          height={40}
          width={120}
          className="object-contain"
          style={{ width: '100px', height: 'auto' }} />
      </Link>
      

    </div>

  )
}

export default Logo;

// font-poppins 