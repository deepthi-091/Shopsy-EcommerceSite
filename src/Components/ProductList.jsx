import ProductPage from "../Pages/ProductPage";
import styles from "../Styles/ProductList.module.css";
export default function ProductList({products}){
    return(
        <div className={styles.container}>
            {products.map((product)=>(
                <div key={product.id} className={styles.card}> 
                    <img src={product.image} alt={product.title} className={styles.image}></img>
                    <h3 className={styles.title}>{product.title}</h3>
                    <p className={styles.price}>${product.price}</p>
                </div>
            ))}
        </div>
    )
}