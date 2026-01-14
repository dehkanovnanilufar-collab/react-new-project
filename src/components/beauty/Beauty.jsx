import "./Beauty.css"
import React from 'react'
import Beauty_img from '../../assets/Rectangle 8.png'
const Beauty = () => {
    return (
        <div className="beauty">
            <div className="beauty_text">
                <h2 className="beauty_h"> The Perfect Beauty Of You</h2>
                <p className="beauty_p">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                </p>
                <p className="beauty_scn_p">It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    <button className="beauty_btn"> Shop Now</button>
            </div>
            <div className="beauty_img">
                <img src={Beauty_img} alt="" />
            </div>
        </div>
    )
}

export default Beauty
