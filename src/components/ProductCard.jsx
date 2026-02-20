import styles from "../styles/ProductCard.module.css";
import {Button, Card, CardContent, Typography} from "@mui/material";

const ProductCard = ({product, isOutOfStock}) => {
    return (
        <card className={`${styles.card} ${isOutOfStock ? styles.outOfStock : ""}`}>
            <CardContent>
            <Typography variant="h5">{product.name}</Typography>
            <Typography color="textSecondary">{product.price}</Typography>

            <Button 
            variant="contained" 
            color="primary" 
            disabled={isOutOfStock}
            >
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </Button>

            <Button 
            variant="outlined" 
            color="error"
            >
                remove
            </Button>
        </CardContent>
    </card>
    );
};

export default ProductCard;