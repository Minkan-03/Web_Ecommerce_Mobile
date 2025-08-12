import axios from "axios";

export const getAllSelectList = () => async (dispatch) => {
    try {
        const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/selectList`)
        dispatch({ type: 'GET_ALL_SELECT_LIST', payload: data })
    } catch (error) {
        console.log(error)
    }
}

export const CreateSelectListItem = (item) => async (dispatch) => {
    try {
        const { data } = await axios.post(`${process.env.REACT_APP_BASE_URL_API}/selectList/create`, item)
        dispatch({ type: 'CREATE_SELECT_LIST_ITEM', payload: data })
    } catch (error) {
        console.log(error)
    }
}

export const UpdateSelectListItem = (item) => async (dispatch) => {
    try {
        const { data } = await axios.put(`${process.env.REACT_APP_BASE_URL_API}/selectList/update/${item._id}`, item)
        dispatch({ type: 'UPDATE_SELECT_LIST_ITEM', payload: data })
    } catch (error) {
        console.log(error)
    }
}

export const getSelectListItemById = (id) => async (dispatch) => {
    try {
        const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/selectList/detail/${id}`)
        dispatch({ type: 'GET_SELECT_LIST_ITEM_BY_ID', payload: data })
    } catch (error) {
        console.log(error)
    }
}

export const deleteSelectListItemById = (id) => async (dispatch) => {
    try {
        const { data } = await axios.delete(`${process.env.REACT_APP_BASE_URL_API}/selectList/delete/${id}`)
        dispatch({ type: 'DELETE_SELECT_LIST_ITEM_BY_ID', payload: data })
    } catch (error) {
        console.log(error)
    }
}