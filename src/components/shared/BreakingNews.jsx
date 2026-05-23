import Marquee from "react-fast-marquee";


const newsData = [
    {
        id: 1,
        title: "AI Technology Continues to Grow Worldwide"
    },
    {
        id: 2,
        title: "Bangladesh Wins Thrilling Cricket Match"
    },
    {
        id: 3,
        title: "New Electric Cars Are Changing the Market"
    },
    {
        id: 4,
        title: "Scientists Discover New Ocean Species"
    },
    {
        id: 5,
        title: "Global Food Prices Show Signs of Falling"
    }
];

const BreakingNews = () => {
    return (
        <div className="flex justify-between gap-3 bg-gray-200 items-center container mx-auto p-2">
            <button className="btn bg-red-500 p-4">Breaking News</button>
            <Marquee className="p-4 space-x-8" pauseOnHover={true}>
                {
                    newsData.map(news=> 
                        (<span key={news.id}> {news.title}</span>)

                    )
                }
            </Marquee>
        </div>
    );
};

export default BreakingNews;