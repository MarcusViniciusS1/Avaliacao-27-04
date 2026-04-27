import { useState, useEffect } from "react"; 
import axios from "axios";

export interface Cart {
    id: number;
    totalProducts: number;
    total: number;
    discountedTotal: number;
    useId: number;
}
interface CartsResponse {
    carts: Cart[];
    total: number;
    skip: number;
    limit: number;
}
export const useCarts = () => {
    const [carts, setCarts] = useState<Cart[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const fetchCarts = async () => {
        try{
            setLoading(true);
            const response = await axios.get<CartsResponse>('https://dummyjson.com/carts');
            setCarts(response.data.carts);
            setLoading(false);
        } catch (err) {
            console.error("Erro ao buscar carrinhos:", err);
            setError("Falha ao carregar os dados");
            setLoading(false);
        }
    };
    useEffect (  () => {
        fetchCarts();
    }, []);
    return { carts, loading, error,refetch: fetchCarts};
};
