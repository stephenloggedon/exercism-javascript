/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */

export const cookingStatus = (remainingTime) => {
    if (remainingTime === 0) return 'Lasagna is done.'
    if (!remainingTime) return 'You forgot to set the timer.'
    
    return 'Not done, please wait.'
}

export const preparationTime = (layers, timePerLayer = 2) => {
    return layers.length * timePerLayer;
}

export const quantities = (layers) => {
    return layers.reduce((quant, layer) => {
        if (layer === 'noodles') quant['noodles'] += 50
        if (layer === 'sauce') quant['sauce'] += 0.2

        return quant
    }, {'noodles': 0, 'sauce': 0})
}

export const addSecretIngredient = (friendsList, myList) => {
    const last = friendsList.at(friendsList.length - 1);
    myList.push(last);
}

export const scaleRecipe = (recipe, desiredPortions) => {
    const copy = { ...recipe }

    for (let key in copy) {
        copy[key] /= 2;
    }

    for (let key in copy) {
        copy[key] *= desiredPortions;
    }

    return copy
}