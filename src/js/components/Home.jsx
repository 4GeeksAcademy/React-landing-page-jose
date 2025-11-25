import React from "react";
//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Hero from "./Hero";
import Card from "./Card";



const cardData = [
	{
		title: " Technology Insights",
		text: "We use cutting-edge technology to deliver innovative solutions that drive success.",
		img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
	},
	{
		title: "Tech Innovations",
		text: "We innovate to create solutions that meet the evolving needs of our clients.",
		img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
	},
	{
		title: "Future Tech",
		text: "We are engaged in shaping the future of technology with forward-thinking solutions.",
		img: "https://images.unsplash.com/photo-1521791136064-7986c2920216"

	}


];



//create your first component
const Home = () => {
	return (

		<div className="text-center">
			<Navbar />
			<Hero />
			<div className="container mt-4">
				<div className="row">
					{cardData.map((card, index) => (
						<Card
							key={index}
							title={card.title}
							text={card.text}
							img={card.img}
						/>
					))
					}
				</div>
			</div>
			<Footer />
		</div>
	);
};

export default Home;