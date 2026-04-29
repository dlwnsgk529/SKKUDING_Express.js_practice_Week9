import fs from 'fs';
const filePath = new URL('../backend/data/restaurant.json', import.meta.url);

const getData = () => {
    const raw = fs.readFileSync(filePath);  
    return JSON.parse(raw);
};

const saveData = (data) => {
    fs.writeFileSync(filePath, JSON.stringify(data,null,2));
};

const getRestaurantList = () => {
    return getData();
};

const getRestaurant = (restaurantName) => {
    let result = getData().restaurants;
    
    result = result.filter(r => r.name === restaurantName);
    
    return result;
};

const addRestaurant = (newRestaurant) => {
    const data = getData();
    if(data.restaurants.some(r=> r.name === newRestaurant.name)){
        return null;
    }

    data.restaurants.push(newRestaurant);
    saveData(data);

    return newRestaurant;
}

const deleteRestaurant = (restaurantName) => {
    const data = getData();
    const dataToDelete = data.restaurants.filter(r => r.name === restaurantName);

    if(dataToDelete.length === 0){
        return null;
    }

    data.restaurants = data.restaurants.filter(
        r => r.name !== restaurantName
    );

    saveData(data);
    return dataToDelete;
}

const updateRestaurant = (restaurantName, updateData) => {
    const data = getData();
    const restaurant = data.restaurants.find(
        r => r.name === restaurantName
    );

    if(!restaurant){
        return null;
    }

    if(updateData.name !== null){
        restaurant.name = updateData.name;
    }
    if(updateData.address !== null){
        restaurant.address = updateData.address;
    }
    if(updateData.phone !== null){
        restaurant.phone = updateData.phone;
    }

    saveData(data);
    return restaurant;
}

export const restaurantService = {
    getRestaurantList,
    getRestaurant,
    addRestaurant,
    deleteRestaurant,
    updateRestaurant
}