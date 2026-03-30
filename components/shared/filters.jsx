import { Title } from "./title"
import { FilterCheckbox } from "./filter-checkbox"
import { Input, Slider } from "../ui"
import { CheckboxFiltersGroup } from "./checkbox-filters-group"

export const Filters = ({ }) => {
    return (
        <div>
            <Title text="Фильтрация" size="sm" className="mb-5 font-bold" />
            {/* Up Checkbox */}
            <div className="flex flex-col gap-4">
                <FilterCheckbox text="Можно собирать" value="1" />
                <FilterCheckbox text="Новинки" value="2" />
            </div>
            {/* Prices */}
            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
                <p className="font-bold mb-3">Цена от и до:</p>
                <div className="flex gap-3 mb-5">
                    <Input type="number" placeholder="0" min={0} max={30000} defaultValue={0} />
                    <Input type="number" min={100} max={1000} placeholder="1000" />
                </div>
                <Slider defaultValue={[0, 1000]} min={0} max={1000} step={50} />
            </div>
            <CheckboxFiltersGroup
                title="Ингридиенты"
                className="mt-5"
                limit={5}
                defaultItems={
                    [
                        {
                            text: "Сырный соус",
                            value: "1"
                        },
                        {
                            text: "Мацарелла",
                            value: "2"
                        },
                        {
                            text: "Чеснок",
                            value: "3"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "4"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "5"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "6"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "7"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "8"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "9"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "10"
                        },
                    ]
                }
                items={
                    [
                        {
                            text: "Сырный соус",
                            value: "1"
                        },
                        {
                            text: "Мацарелла",
                            value: "2"
                        },
                        {
                            text: "Чеснок",
                            value: "3"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "4"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "5"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "6"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "7"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "8"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "9"
                        },
                        {
                            text: "Соленные огурчики",
                            value: "10"
                        },
                    ]
                }
                
                
            />
        </div>
    )
}
