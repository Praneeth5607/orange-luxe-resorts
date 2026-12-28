
import './gallery.css';

const images = require.context(
    './assets/resort_images',
    false,
    /\.(png|jpe?g|webp)$/
);

const imageList = images.keys().map(images);

function Gallery() {
    return (
        <div className="gallery-container">
           
            <h1>Our Gallery</h1>

            <div className="gallery">

                {imageList.map((image, index) => (
                    <div className="gallery-item" key={index}>
                        <img
                            src={image}
                            alt={`Resort ${index + 1}`}
                        />
                    </div>
                ))}

            </div>

        </div>
    );
}

export default Gallery;
