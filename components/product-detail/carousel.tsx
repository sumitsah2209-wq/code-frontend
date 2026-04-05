'use client'
import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from 'next/image';
import { IImage } from '@/types/global.types';

interface IProps {
    images: IImage[]
}

const ImageCarousel = ({ images }: IProps) => {
    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 1000,
        autoplaySpeed: 3000,
    };
    return (
        <div className="slider-container w-full h-100 rounded">
            <Slider {...settings}>
                {images.map((img) => {
                    return (
                        <div className='w-full h-95 rounded overflow-clip'>
                            <Image
                                src={img.path}
                                alt='Images'
                                height={1000}
                                width={1000}
                                className='h-full w-full'

                            />
                        </div>
                    )
                })}
            </Slider>
        </div>)

}

export default ImageCarousel