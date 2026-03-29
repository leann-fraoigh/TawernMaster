import { useState } from 'react'
import './App.css'
import { cookies } from './mock/recipe.js'
import type { Recipe, ServingUnit, Unit } from './type';

function App() {
  const oatmealCookies: Recipe = cookies;
  const UNIT_TO_RUSSIAN: Record<Unit, string> = {
  'gram': 'г',
  'piece': 'шт',
  'milliliter': 'мл',
  'tablespoon': 'ст. л.',
  'tablespoon_flat': 'ст. л. (б. г.)', // бs. г. = без горки
  'teaspoon': 'ч. л.',
  'teaspoon_flat': 'ч. л. (б. г.)', // б. г. = без горки
};

const SERVING_UNIT_TO_RUSSIAN: Record<ServingUnit, string> = {
  'piece': 'шт',
  'portion': 'порций',
}

  const UNIT_TO_DECIMAL: Record<Unit | ServingUnit, 1 | 0> = {
    'gram': 0,
    'piece': 1,
    'milliliter': 0,
    'tablespoon': 1,
    'tablespoon_flat': 1,
    'teaspoon': 1,
    'teaspoon_flat': 1,
    'portion': 1,
  }

  const recipe = oatmealCookies
  const [proportion, setProportion] = useState<number>(1)
  const [isEditing, setIsEditing] = useState<boolean>(false)

  
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const ingredientDefaultAmount = parseFloat(event.target.getAttribute('data-default-amount') || '1');
    const inputValue = parseFloat(event.target.value);
    const ratio = inputValue / ingredientDefaultAmount;
    setProportion(ratio);
  }  

  const handleResetButttonClick = () => {
    setProportion(1);
  }

  const handleSaveChangesButttonClick = () => {
    setIsEditing(false);
  }

  const handleEditCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsEditing(event.target.checked);
  }

  const calulateValueWithUnit = (amount: number, unit: Unit) => {
    const decimalPlaces = UNIT_TO_DECIMAL[unit];
    const value = decimalPlaces === 0 ? Math.round(amount) : Math.round(amount * 10) / 10;
    return value;
  }

  const listIngredients = recipe.ingredients.map((ingredient, index) => {
    const listKey = ingredient.name + index;
    return (<li key={listKey} className={'recipe__ingredient-item'}>
      <label className='recipe__ingredient-label'>
        <span className='recipe__ingredient-amount'>
          { }
          {ingredient.quantity.amount instanceof Array ? (
            ingredient.quantity.amount.map((amount, index, arr) => {
              return ingredient.quantity.amount && 
              <span key={listKey + index}>
                <input className={'recipe__input'} data-default-amount={amount} name={recipe.id + ingredient.name + index} onChange={handleInputChange} type="number" min='0' step='any' value={calulateValueWithUnit(amount * proportion, ingredient.quantity.unit)}/>
                {index < arr.length - 1 && ' – '}
                
              </span>
              })
          ) : (
            ingredient.quantity.amount && (
              <input className={'recipe__input'} data-default-amount={ingredient.quantity.amount} name={recipe.id + ingredient.name} onChange={handleInputChange} type="number" min='0' step='any' value={calulateValueWithUnit(ingredient.quantity.amount * proportion, ingredient.quantity.unit)}/>
            )
          )}
          {UNIT_TO_RUSSIAN[ingredient.quantity.unit]}
        </span>
        <span className='recipe__ingredient-name'>{ingredient.name}</span>
      </label>
      </li>)
  })

  const servings = () => {
    if (recipe.servings) {
      return (
        <label className='recipe__total-amount'>
          <input className={'recipe__input'} data-default-amount={recipe.servings.amount} name='servings' onChange={handleInputChange} type="number" min='0' step='any' value={calulateValueWithUnit(recipe.servings.amount * proportion, 'piece')}/>
          {SERVING_UNIT_TO_RUSSIAN[recipe.servings.unit]}
        </label>
      )
    }
  }

  const notes = recipe.notes ? (
    <div className='recipe__notes'>
      <h2 className='recipe__notes-title'>Notes</h2>
      <ul className='recipe__notes-list' role='list'>
        {recipe.notes.map((note, index) => (
          <li key={index} className='recipe__notes-item'>{note}</li>
        ))}
      </ul>
    </div>
  ) : null;

  return (
    <div className="cookbook">
      <h1 className='recipe__name'>{recipe.name}</h1>
      <form action="#" className={isEditing ? 'recipe__form recipe__form--editing' : 'recipe__form'}>
        <div className='recipe__form-header'>
          <button className='recipe__reset-button' type='button' onClick={handleResetButttonClick}>reset</button>
          {/* <label>
            <input name='old-edit' type='checkbox' onChange={handleEditCheckboxChange} checked={isEditing} />
            Edit
          </label> */}
          <div className='recipe__edit-section'>
            <label>
              Edit
              <input name='edit' type="checkbox" onChange={handleEditCheckboxChange} checked={isEditing} switch=""/>
            </label>
            {isEditing && <button className='recipe__save-button' type='button' onClick={handleSaveChangesButttonClick}>Save Changes</button>}
          </div>
          {servings() ?? null}
        </div>
        <ul className='recipe__ingredient-list' role='list'>
          {listIngredients}
        </ul>
      </form>
      {notes}
    </div>
  )
}

export default App
