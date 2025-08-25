import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "./ProductDetails.module.css";

const ProductDetails = () => {
  const  parameters  = useParams();
  const [product, setProduct] = useState([]);
  console.log(parameters);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${parameters.id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, []);

  return (
    <div>
      <section className={styles.ProductDetailsWrap}>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="col-md-6">
              <h1>{product.title}</h1>
              <span className={styles.productCategory}> {product.category}  </span>
              <p>{product.description}</p>
      
              {product.rating && (
                <div className={styles.ratingWrap} >
                  <strong>Rating:</strong>{" "}
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i}>
                      {i < Math.round(product.rating.rate) ? "★" : "☆"}                     
                    </span> 
                    
                  ))}
                  <span>({product.rating.rate})</span>
                   
                  <br />
                  <small>({product.rating.count} reviews)</small>
                </div>
              )}
              <strong className={styles.price} >  ${product.price} USD</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
