export type Unit = 'gram' | 'piece' | 'milliliter' | 'tablespoon' | 'tablespoon_flat' | 'teaspoon' | 'teaspoon_flat';
export type ServingUnit = 'piece' | 'portion';
type timeUnit = 'мин' | 'час';

// TODO
// Время приготовления
// Заметки
// Description
// Servings
// Source
// После сохранения - на страницу рецепта
// приватность рецептов - приватный, доступный по ссылке
// Группы ингредиентов
// .unit - селект


type Ingredient = {
  name: string;
  quantity: {
    amount?: number | number[]; // TODO is optional?
    unit: Unit;
  };
}

type OvenSettings = {
    temperature: number;
    cooking_time: {
        amount?: number | number[]; // TODO is optional?
        unit: timeUnit;
  };
}

type Serves = {
    unit: ServingUnit;
    amount: number;
}

export type Recipe = {
  id: number;
  name: string;
  description?: string;
  notes?: string[];
  steps: string[];
  serves?: Serves;
  ingredients: Ingredient[],
  ovenSettings?: OvenSettings;
  source?: string;
};
