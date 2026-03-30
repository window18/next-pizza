import Image from "next/image"
import { Container } from "./container"
import { Button } from "../ui"
import { User, ShoppingCart, ArrowRight } from "lucide-react"
export const Header = ({ }) => {
    return (
        <header className="border border-b">
            <Container className="flex items-center justify-between py-8">
                {/* Left */}
                <div className="flex items-center gap-4">
                    <Image src="/logo.png" alt="Logo" width={32} height={32} />
                    <div>
                        <h1 className="text-2xl uppercase font-black">Next Pizza</h1>
                        <p className="text-sm text-gray-400 leading-3">вкусней уже некуда</p>
                    </div>
                </div>
                {/* Right */}
                <div className="flex items-cente gap-3">
                    <Button variant="outline" className="h-[50px] flex items-center gap-2 px-[22px]">
                        <User size={16} />
                        Войти
                    </Button>
                    <div>
                        <Button className="relative group h-[50px] px-[23px]">
                            <b>520 грн</b>
                            <span className="h-full w-[1px] bg-white/30 mx-3"/>
                            <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
                                <ShoppingCart className="h-4 w-4 relative" strokeWidth={2}/>
                                <b>3</b>
                            </div>
                            <ArrowRight size={20} className="absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"/>
                        </Button>
                    </div>
                </div>
            </Container>
        </header>
    )
}