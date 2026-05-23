import Image from "next/image";
import Link from "next/link";
import { CiBookmark } from "react-icons/ci";
import { FaRegStar } from "react-icons/fa";
import { IoShareSocialOutline } from "react-icons/io5";
import { MdOutlineRemoveRedEye } from "react-icons/md";

const MidleBar = ({ n }) => {

    return (
        <div className="space-y-4">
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
                    <p className="line-clamp-3">{n.details}</p>
                    <Link href={`/news/${n._id}`}>
                    <button className="btn w-40">See more </button>
                    </Link>
                    <div className=" flex justify-between">
                        <p className="flex gap-3 items-center"><FaRegStar />
                            {n.rating.number}</p>
                        <p className="flex gap-3 items-center"> <MdOutlineRemoveRedEye />
                            {n.total_view}</p>
                        {/* <button className="btn btn-primary">Buy Now</button> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MidleBar;