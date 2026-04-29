import {restaurantService} from '../service/restaurantService.js';

// 전체 맛집 목록 반환
const getRestaurantList = (req, res) => {
    try {
        const result = restaurantService.getRestaurantList();
        res.status(200).json({
            success : true,
            data: result
        });
    } catch (error) {
        res.status(500).json({ 
            error : "서버 오류" 
        });
    }
};

// 특정 맛집 정보 반환
const getRestaurant = (req, res) => {
    try {
        const {restaurantName} = req.query;
        const result = restaurantService.getRestaurant(restaurantName);

        if(result.length === 0){
            return res.status(404).json({
                "error" : "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success : true,
            data : result
        });
    } catch (error) {
        res.status(500).json({
            error : "서버 오류"
        });
    }
};

const addRestaurant = (req, res) => {
    const result = restaurantService.addRestaurant(req.body);
    try {
        if(result === null){
            return res.status(409).json({
                "error" : "이미 해당 맛집 정보가 존재합니다."
            });
        }
        res.status(201).json({
            success : true,
            data : result
        });
    } catch(error) {
        res.status(500).json({
            error : "서버 오류"
        })
    }
    
};

const deleteRestaurant = (req, res) => {
    const {restaurantName} = req.query;
    const result = restaurantService.deleteRestaurant( restaurantName );

    try {
        if(result === null){
            return res.status(404).json({
                "error" : "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success : true,
            data : result
        });
    } catch(error){
        res.status(500).json({
            error : "서버 오류"
        })
    }
};

const updateRestaurant = (req,res) => {
    const {restaurantName} = req.query;
    const updateData = req.body;
    const result = restaurantService.updateRestaurant(restaurantName, updateData);

    try {
        if(result === null){
            return res.status(404).json({
                error: "해당 맛집 정보가 존재하지 않습니다."
            });
        }
        res.status(200).json({
            success: true,
            data : result
        });
    } catch(error) {
        res.status(500).json({
            error: "서버 오류"
        });
    }
    

}

export const restaurantController = {
    getRestaurantList,
    getRestaurant,
    addRestaurant,
    deleteRestaurant,
    updateRestaurant
};