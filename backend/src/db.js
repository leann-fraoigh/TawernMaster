import { DatabaseSync } from 'node:sqlite';
const database = new DatabaseSync('tm.db');

export const getRecipes = async () => {
    const recipes = database.prepare('SELECT id, name FROM recipes').all();
    return recipes;
}

export const getRecipesById = async (id) => {
    const recipe = database.prepare(
        `SELECT r.id AS recipe_id, r.name AS recipe_name, i.name, i.amount, i.amount_max, i.amount_unit, os.temperature, os.time, os.time_max, os.time_unit
        FROM recipes AS r
        JOIN ingredients AS i ON r.id = i.recipe_id
        JOIN oven_settings AS os ON r.id = os.recipe_id
        WHERE r.id = ?`
    ).all(id);
    return formatRecipeData(recipe);
}

const formatRecipeData = (recipe) => {
    const recipeDescription = {
        id: recipe[0].recipe_id,
        name: recipe[0].recipe_name,
    }

    const ingredients = recipe.map(item => ({
        name: item.name,
        quantity: {
            amount: item.amount_max ? [item.amount, item.amount_max] : item.amount,
            unit: item.amount_unit
        }
    }))

    const ovenSettings = {
        temperature: recipe[0].temperature,
        time: {
            amount: recipe[0].time_max ? [recipe[0].time, recipe[0].time_max] : recipe[0].time,
            unit: recipe[0].time_unit
        }
    }

    return { ...recipeDescription, ingredients, ovenSettings }
}