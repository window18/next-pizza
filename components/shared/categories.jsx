import { cn } from "@/lib/utils"
export const Categories = ({ }) => {
    const cats = ['Пиццы', 'Комбо', 'Закуски', 'Коктейли', 'Кофе', 'Напитки', 'Десерты', 'Десерты'];
    const activeIndex = 0;
    return (
        <div className="inline-flex gap-1 bg-gray-50 p-1 rounded-2xl">
            {cats.map((cat, index) => (
                <a href="" key={index} className={cn(
                    'flex items-center font-bold h-11 rounded-2xl px-5',
                    activeIndex === index && 'bg-white shadow-md shadow-gray-200 text-[#FE5F00]',
                )}>
                    <button className="cursor-pointer">{cat}</button>
                </a>
            ))}
        </div>
    )
}

