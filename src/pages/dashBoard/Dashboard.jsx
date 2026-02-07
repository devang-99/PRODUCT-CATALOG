import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../redux/productSlice';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const Dashboard = () => {

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])
    const store = useSelector((state) => state.productStore) // selecting everything from store
    const { products, loading, error } = store //  destructing the selected arguments from store

    if (loading) {
        return <p>Loading...</p>
    }
    if (error) {
        return <p>{error}</p>
    }
    return (
        <div style={{display:'flex', flexDirection:"column"} }>
            {products.map((product) => (
                <div key={product.id} style={{height:"100px" , width:"50px"}}>

                    <img src={product.thumbnail} alt={product.title} style={{height:"50px" , width:"50px"}} />
                   <h6> {product.title}</h6>
                   <h6> {product.price}</h6>
                    
                </div>
    // <Card key={product.id} sx={{ maxWidth: 70, maxHeight:35  , display:'flex',gap:5,flexDirection:"row" }}>
    //   <CardMedia
    //     sx={{ height: 300  }}
    //     image={product.thumbnail}
    //     title={product.title}
    //   />
    //   <CardContent>
    //     <Typography gutterBottom variant="h5" component="div">
    //      {product.title}
    //     </Typography>
    //     <Typography variant="body2" sx={{ color: 'text.secondary' }}>
    //     {product.category}
    //     </Typography>
    //   </CardContent>
    //   <CardActions>
    //     <Button size="small">Share</Button>
    //     <Button size="small">Learn More</Button>
    //   </CardActions>
    // </Card>

            )
            )}
        </div>
    )
}

export default Dashboard





