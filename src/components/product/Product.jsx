import "./Product.css"
import { FaArrowRight } from "react-icons/fa6";
import product__img from "../../assets/pump-bottle-02 1.png"
import React from 'react'
import products_scn_img    from '../../assets/jar-15 1.png'

const Product = () => {
    return (
        <div className="Product">
            <h2 className="Product_title">Our Porular Product</h2>
            <div className="product_paragraf">
                <p className="Product_p">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
                <div className="icon_product">
                    <u>Discover Our Products</u>
                    <FaArrowRight />
                </div>
            </div>
            <div className="crds">
                <div className="card">
                    <img src={product__img} alt="img" />
                    <h2 className="crd_h">Cosmetic products</h2>
                    <p className="crd__p">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
                    <div className="card_t">
                        <div className="crd_btns">
                            <button className="crd_first_btn">Buy Now</button>
                            <button className="crd_second_btn">Add To Cart</button>
                        </div>
                        <p className="crd_p">$120</p>
                    </div>
                </div>
                <div className="card">
                    <img src={products_scn_img} alt="img" />
                    <h2 className="crd_h">Cosmetic products</h2>
                    <p className="crd__p">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
                    <div className="card_t">
                        <div className="crd_btns">
                            <button className="crd_first_btn">Buy Now</button>
                            <button className="crd_second_btn">Add To Cart</button>
                        </div>
                        <p className="crd_p">$120</p>
                    </div>
                </div>

                </div>

            </div>
        // </div>
    )
}

export default Product
