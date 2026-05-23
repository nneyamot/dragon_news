import { getNewsDetails } from '@/lib/dataFetch';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { BiArrowBack } from 'react-icons/bi';
import { CiBookmark } from 'react-icons/ci';
import { FaRegStar } from 'react-icons/fa';
import { IoShareSocialOutline } from 'react-icons/io5';
import { MdOutlineRemoveRedEye } from 'react-icons/md';

export const generateMetadata = async ({ params }) => {
    const { id } = await params;
    console.log(id, "news id")
    const news =await getNewsDetails(id);
    return {
        title: news.title,
        description: news.details,
    }
}

const NewsDetailsPage = async ({ params }) => {
    const { id } = await params;

    const n = await getNewsDetails(id);

    return (
        <div className="card bg-base-100  shadow-sm">
            <div className="flex justify-between items-center p-3 bg-slate-200 rounded-xl">

                <figure className="flex gap-3">
                    <Image src={n.author.img} alt={n.author.name} width='30' height='30'></Image>
                    <div>
                        <h1>{n.author.name}</h1>
                        <p>{n.author.published_date}</p>
                    </div>
                </figure>
                <div className="flex gap-2">
                    <CiBookmark />
                    <IoShareSocialOutline />
                </div>

            </div>

            <div className="card-body">
                <h2 className="card-title text-xl font-bold">{n.title}</h2>
                <Image src={n.image_url} alt='imag_details' width='300' height='300' w-full></Image>
                <p className="">{n.details}</p>

                <div className=" flex justify-between">
                    <p className="flex gap-3 items-center"><FaRegStar />
                        {n.rating.number}</p>
                    <p className="flex gap-3 items-center"> <MdOutlineRemoveRedEye />
                        {n.total_view}</p>
                    {/* <button className="btn btn-primary">Buy Now</button> */}
                </div>
                <Link href={`/category/${n.category_id}`}>
                    <button className="btn  w-full bg-purple-400 text-white"><BiArrowBack></BiArrowBack> All news in this category</button>
                </Link>
            </div>
        </div>
    );
};

export default NewsDetailsPage;