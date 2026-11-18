import axios from 'axios';
import React from 'react';

export const getStores = () => axios.get('/api/stores/');

export const getProductsByStore = (storeId: number) => axios.get(`/api/stores/${storeId}/products`);
