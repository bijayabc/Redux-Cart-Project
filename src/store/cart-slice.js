import { createSlice } from "@reduxjs/toolkit";
import { showNotification } from "./ui-slice";

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        itemsList: [],
        totalQuantity: 0,
        showCart: false,
    },
    reducers: {
        addToCart(state, action) {
            const newItem = action.payload

            // Check if item exists
            const existingItem = state.itemsList.find(item => item.id === newItem.id)

            if (existingItem) {
                existingItem.quantity += 1
                existingItem.totalPrice += newItem.price
            } else {
                state.itemsList.push({
                    id: newItem.id,
                    name: newItem.name,
                    price: newItem.price,
                    totalPrice: newItem.price,
                    quantity: 1
                })
                state.totalQuantity += 1
            }
        },
        removeFromCart(state, action) {
            const itemId = action.payload
            // Check if item exists
            const existingItem = state.itemsList.find(item => item.id === itemId)

            if (existingItem) {
                if (existingItem.quantity === 1) {
                    state.itemsList = state.itemsList.filter(item => item.id !== itemId)
                    state.totalQuantity -= 1
                } else {
                    existingItem.quantity -= 1
                    existingItem.totalPrice -= existingItem.price
                    state.totalQuantity -= 1
                }
            } else {
                console.log("Item doesn't exist in the cart")
            }
        },
        setShowCart(state) {
            state.showCart = !state.showCart
        },
        fillRetrievedData(state, action) {
            const data = action.payload
            if (data && data.itemsList) {
                state.itemsList = data.itemsList
                state.showCart = data.showCart || false
                // Recalculate totalQuantity
                state.totalQuantity = data.totalQuantity || 0
            }
        }
    }
})

export const sendCartDataThunk = (cart) => {
    return async(dispatch) => {
        // sending
        dispatch(showNotification({type:'warning', message:'Saving items...', open:true}))

        try {
        const res = await fetch(
            'https://redux-cart-5b120-default-rtdb.firebaseio.com/cartitems.json', 
            {
                method: 'PUT',
                body: JSON.stringify(cart)
            })
        const data = await res.json()

        // sent
        dispatch(showNotification({type:'success', message:'Saved successfully!', open:true}))
        } catch (error) {
        // error
        dispatch(showNotification({type:'error', message:'Unable to save items', open:true}))
        }
    }
}

export const getCartDataThunk = () => {
    return async(dispatch) => {
        // retrieving
        dispatch(showNotification({type:'warning', message:'Retrieving items...', open:true}))

        try {
            const res = await fetch('https://redux-cart-5b120-default-rtdb.firebaseio.com/cartitems.json', 
            {
                method: 'GET',
            })
            const data = await res.json()
            dispatch(fillRetrievedData(data))
            // retrieved
            dispatch(showNotification({type:'success', message:'Retrieved successfully!', open:true}))
        } catch (error) {
            // error
            dispatch(showNotification({type:'error', message:'Unable to retrieve items', open:true}))
        }
    }
}


export const { addToCart, removeFromCart, setShowCart, fillRetrievedData } = cartSlice.actions
export default cartSlice.reducer