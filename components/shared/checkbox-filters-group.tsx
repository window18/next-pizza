"use client"
import { Input } from "../ui"
import React from "react"
import { FilterChecboxProps, FilterCheckbox } from "./filter-checkbox"
type Item = FilterChecboxProps
interface Props {
    title: string,
    items: Item[],
    defaultItems: Item[],
    limit?: number,
    searchInputPlaceholder?: string,
    onChange?: (values: string[]) => void
    defaultValue?: string[]
}
export const CheckboxFiltersGroup: React.FC<Props> = ({
    title,
    items,
    defaultItems,
    limit = 5,
    searchInputPlaceholder = 'Поиск...',
    onChange,
    defaultValue,
}) => {
    const [showAll, setShowAll] = React.useState(false)
    const list = showAll ? items : defaultItems?.slice(0, limit)
    return (
        <div>
            <p className="font-bold mb-3">{title}</p>
            {showAll ?? <div className="mb-5">
                <Input placeholder={searchInputPlaceholder} className="bg-gray-50 border-none" />
            </div>}
            <div className="flex flex-col gap-4 max-h-96 pr-2 overflow-auto">
                {list.map((item, index) => (
                    <FilterCheckbox
                        text={item.text}
                        value={item.value}
                        checked={false}
                        key={String(item.value)}
                        endAdornment={item.endAdornment}
                        onCheckedChange={() => console.log()}
                    />
                ))}
            </div>
        </div>
    )
}
