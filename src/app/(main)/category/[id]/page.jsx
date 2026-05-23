import LeftSideBar from "@/components/shared/homePage/LeftSideBar";
import MidleBar from "@/components/shared/homePage/MidleBar";
import RightSideBar from "@/components/shared/homePage/RightSideBar";
import { getNewsCategories, getNewsCategory } from "@/lib/dataFetch";




const NewsCategoryPage = async ({ params }) => {
    const { id } = await params;


    const categories = await getNewsCategories();
    const news = await getNewsCategory(id);
    return (
        <div className="grid grid-cols-12 container mx-auto m-10">
            <div className=" col-span-3">
                <LeftSideBar categories={categories} activeId={id}></LeftSideBar>
            </div>
            <div className="col-span-6">
                <h1 className="text-lg font-bold ">All News</h1>
                <div className="space-y-4">

                    {
                        news.map(n => <MidleBar key={n._id} n={n}></MidleBar>)
                    }
                </div>
            </div>
            <div className=" col-span-3">
                <RightSideBar></RightSideBar>
            </div>


        </div>
    );
};

export default NewsCategoryPage;