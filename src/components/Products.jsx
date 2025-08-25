import { use, useEffect, useState } from "react";
import { ThemeConsumer } from "react-bootstrap/esm/ThemeProvider";
import styles from "./Products.module.css";
import { data, Link } from "react-router-dom";

const Products = () => {
  const categories = [
    "All",
    "men's clothing",
    "jewelery",
    "electronics",
    "women's clothing",
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [content, setContent] = useState([]);
  const [searchValue, setSearchValue] = useState([]);
  const [minPrice, setMinPrice] = useState();
  const [maxPrice, setMaxPrice] = useState();


  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setContent(data);
      });
  }, []);

  useEffect(() => {
    const searchedData = products.filter((prod) =>
      prod.title.toLowerCase().includes(searchValue.toLowerCase())
    );
    setContent(searchedData);
  }, [searchValue]);



    const handleChange = (category) => {
    setActiveCategory(category);

    if (category === "All") {
      setContent(products);
    } else {
      const filtered = products.filter((item) => item.category === category);
      setContent(filtered);
    }
  };



  // useEffect(()=> {
  //   const filteredPrice = content.filter((price)=> {} )
  // }, [minPrice,maxPrice] )

  const handleFilter = (category) => {
    const filteredPrice = content.filter(
      (product) => product.price >= minPrice && product.price <= maxPrice
    );
    setContent(filteredPrice);
  };

  const handleRemoveFilter = () => {
    setMinPrice("");
    setMaxPrice("");
    setContent(filtered);
  };

  return (
    <div>
      <div className={styles.priceFilter}>
        <label>
          Min Price:
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </label>
        <label>
          Min Price:
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </label>
        <button onClick={handleFilter}>Apply</button>
        <button onClick={handleRemoveFilter}>Remove Filter</button>
      </div>

      <div className={styles.searchWrap}>
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
      <div className={styles.categoriesWrap}>
        {categories.map((category) => (
          <span
            key={category}
            className={`${styles.category} ${
              activeCategory === category ? styles.active : ""
            } `}
            onClick={() => handleChange(category)}
          >
            {category}
          </span>
        ))}
      </div>

      <div className="row">
        {content.map((item) => (
          <div className="col-12 col-md-3 gy-5">
            <Link
              to={`/product/${item.id}`}
              key={item.id}
              className={styles.productCard}
            >
              <img src={item.image} alt={item.title} width={261} height={346} />
              <span className={styles.productTitle}>{item.title}</span>
              <p className={styles.itemDescription}>{item.description}</p>
              {/* <div className={styles.ratingsWrap} ><span>Ratings</span> <div><span>{item.rating.rate}</span>/<span>{item.rating.count}</span></div> </div> */}
              <div className={styles.ratingsWrap}>
                <span>Ratings</span>
                <div>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i}>
                      {i < Math.round(item.rating.rate) ? "★" : "☆"}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.priceWrap}>
                <span>Price:</span>{" "}
                <div>
                  {" "}
                  <span>{item.price}</span> USD{" "}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
