import { useState } from 'react'
import './App.css'
type Unit = 'gram' | 'piece' | 'milliliter' | 'tablespoon' | 'tablespoon_flat' | 'teaspoon' | 'teaspoon_flat';

type timeUnit = 'мин' | 'час';

type Recipe = {
  name: string;
  amount: {
    pieces?: number;
    portions?: number;
    form_diameter_cm?: number;
  };
  ingredients: {
    name: string;
    quantity: {
      amount?: number | number[];
      unit: Unit;
    };
  }[],
  'ovenSettings'?: {
    temperature: number;
    cooking_time: {
      amount?: number | number[];
      unit: timeUnit;
    };
  }
};


function App() {
  const oatmealCookies: Recipe = {
    name: 'Овсяночка',
    amount: {
      pieces: 25,
    },
    ingredients: [
      {
        name: 'Сливочное масло',
        quantity: {
          amount: 85,
          unit: 'gram',
        },
      },
      {
        name: 'Сахар',
        quantity: {
          amount: 125,
          unit: 'gram',
        },
      },
      {
        name: 'Овсяная мука',
        quantity: {
          amount: 75,
          unit: 'gram',
        },
      },
      {
        name: 'Пшеничная мука',
        quantity: {
          amount: 175,
          unit: 'gram',
        },
      },
      {
        name: 'Ванильный сахар',
        quantity: {
          amount: 10,
          unit: 'gram',
        },
      },
      {
        name: 'Корица',
        quantity: {
          amount: 0.5,
          unit: 'teaspoon_flat',
        },
      },
      {
        name: 'Сода',
        quantity: {
          amount: 0.3,
          unit: 'teaspoon_flat',
        },
      },
      {
        name: 'Соль',
        quantity: {
          amount: 0.3,
          unit: 'teaspoon_flat',
        },
      },
      {
        name: 'Вода',
        quantity: {
          amount:[50, 75],
          unit: 'milliliter',
        },
      },
      
    ],
    ovenSettings: {
      temperature: 180,
      cooking_time: {
        amount: [10, 15],
        unit: 'мин',
      },
    },
  }

  const UNIT_TO_RUSSIAN: Record<Unit, string> = {
  'gram': 'г',
  'piece': 'шт',
  'milliliter': 'мл',
  'tablespoon': 'ст. л.',
  'tablespoon_flat': 'ст. л. (б. г.)', // б. г. = без горки
  'teaspoon': 'ч. л.',
  'teaspoon_flat': 'ч. л. (б. г.)', // б. г. = без горки
};

  const UNIT_TO_DECIMAL: Record<Unit, 1 | 0> = {
    'gram': 0,
    'piece': 1,
    'milliliter': 0,
    'tablespoon': 1,
    'tablespoon_flat': 1,
    'teaspoon': 1,
    'teaspoon_flat': 1,
  }

  const recepie = oatmealCookies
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

  const handleEditCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsEditing(event.target.checked);
  }

  const calulateValueWithUnit = (amount: number, unit: Unit) => {
    const decimalPlaces = UNIT_TO_DECIMAL[unit];
    const value = decimalPlaces === 0 ? Math.round(amount) : Math.round(amount * 10) / 10;
    return value;
  }

  const listIngredients = recepie.ingredients.map((ingredient, index) => {
    const listKey = ingredient.name + index;
    return (<li key={listKey} className={'app__ingredient-item'}>
      <label className='app__ingredient-label'>
        <span className='app__ingredient-amount'>
          {ingredient.quantity.amount instanceof Array ? (
            ingredient.quantity.amount.map((amount, index) => (
              <input className={'app__input'} key={listKey + index} data-default-amount={amount} name={recepie.name + index + index} onChange={handleInputChange} type="number" min='0' step='any' value={calulateValueWithUnit(amount * proportion, ingredient.quantity.unit)}/>
            ))
          ) : (
            ingredient.quantity.amount && (
              <input className={'app__input'} data-default-amount={ingredient.quantity.amount} name={recepie.name + index} onChange={handleInputChange} type="number" min='0' step='any' value={calulateValueWithUnit(ingredient.quantity.amount * proportion, ingredient.quantity.unit)}/>
            )
          )}
          {UNIT_TO_RUSSIAN[ingredient.quantity.unit]}
        </span>
        <span className='app__ingredient-name'>{ingredient.name}</span>
      </label>
      </li>)
  })

  const pieces = () => {
    if (recepie.amount.pieces) {
      return (
        <label>
          <input className={'app__input'} data-default-amount={recepie.amount.pieces} name='pieces' onChange={handleInputChange} type="number" min='0' step='any' value={calulateValueWithUnit(recepie.amount.pieces * proportion, 'piece')}/>
          {UNIT_TO_RUSSIAN['piece']}
        </label>
      )
    }
  }

  return (
    <>
      <h1>{recepie.name}</h1>
      <form action="#" className={isEditing ? 'app app--editing' : 'app'}>
        <button type='button' onClick={handleResetButttonClick}>reset</button>
        <br/>
        <br/>
        <label>
          <input name='edit' type='checkbox' onChange={handleEditCheckboxChange}/>
          Edit
        </label>
        <br/>
        <br/>
        {pieces() ?? null}
        <ul className='app__ingredient-list'>
          {listIngredients}
        </ul>
      </form>
    </>
  )
}

export default App
