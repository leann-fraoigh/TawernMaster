export const cookies = {
    id: 1,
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