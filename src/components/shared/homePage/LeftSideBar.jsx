import Link from "next/link";

const LeftSideBar = ({ categories, activeId }) => {
    return (
        <div>
            <h1 className="text-lg font-bold ">All Categories</h1>
            {
                categories.news_category.map(category => {
                    return <ul key={category.category_id} className="space-y-3 text-center ">
                        <Link href={`/category/${category.category_id}`}
                        className="block m-2 p-2 ">
                            <button className={`${activeId === category.category_id && "bg-purple-500 text-white rounded p-3"}
                       `}>{category.category_name} </button>

                        </Link>
                    </ul>
                })
            }
        </div>
    );
};

export default LeftSideBar;